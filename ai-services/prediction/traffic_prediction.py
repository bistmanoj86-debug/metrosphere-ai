import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout, Bidirectional
from tensorflow.keras.optimizers import Adam
from sklearn.preprocessing import MinMaxScaler
import pandas as pd
from datetime import datetime, timedelta
import json

class TrafficPredictionModel:
    def __init__(self, sequence_length=24, n_features=5):
        """
        LSTM-based Traffic Prediction Model

        Args:
            sequence_length: Number of time steps to look back
            n_features: Number of features (vehicle_count, congestion, speed, etc.)
        """
        self.sequence_length = sequence_length
        self.n_features = n_features
        self.model = None
        self.scaler = MinMaxScaler()
        self.is_trained = False

    def build_model(self, units=128, dropout_rate=0.2):
        """Build LSTM model architecture"""
        model = Sequential([
            Bidirectional(LSTM(units, return_sequences=True), 
                         input_shape=(self.sequence_length, self.n_features)),
            Dropout(dropout_rate),
            LSTM(units // 2, return_sequences=False),
            Dropout(dropout_rate),
            Dense(64, activation='relu'),
            Dense(32, activation='relu'),
            Dense(3)  # Predict: vehicle_count, congestion, speed
        ])

        model.compile(
            optimizer=Adam(learning_rate=0.001),
            loss='mse',
            metrics=['mae']
        )

        self.model = model
        print("[LSTM] Model built successfully")
        return model

    def prepare_data(self, data):
        """
        Prepare data for LSTM

        Args:
            data: DataFrame with columns [timestamp, vehicle_count, congestion, speed, flow_rate, density]
        """
        # Select features
        features = ['vehicle_count', 'congestion', 'speed', 'flow_rate', 'density']
        df = data[features].copy()

        # Scale data
        scaled_data = self.scaler.fit_transform(df)

        # Create sequences
        X, y = [], []
        for i in range(len(scaled_data) - self.sequence_length):
            X.append(scaled_data[i:(i + self.sequence_length)])
            y.append(scaled_data[i + self.sequence_length, :3])  # Predict first 3 features

        X = np.array(X)
        y = np.array(y)

        # Split into train and test
        split = int(0.8 * len(X))
        X_train, X_test = X[:split], X[split:]
        y_train, y_test = y[:split], y[split:]

        return X_train, X_test, y_train, y_test

    def train(self, data, epochs=50, batch_size=32, validation_split=0.2):
        """Train the model"""
        if self.model is None:
            self.build_model()

        X_train, X_test, y_train, y_test = self.prepare_data(data)

        # Callbacks
        early_stopping = tf.keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True
        )

        reduce_lr = tf.keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=5,
            min_lr=0.00001
        )

        # Train
        history = self.model.fit(
            X_train, y_train,
            epochs=epochs,
            batch_size=batch_size,
            validation_split=validation_split,
            callbacks=[early_stopping, reduce_lr],
            verbose=1
        )

        self.is_trained = True

        # Evaluate
        loss, mae = self.model.evaluate(X_test, y_test, verbose=0)
        print(f"[LSTM] Training complete - Test MAE: {mae:.4f}")

        return history

    def predict(self, recent_data, steps=24):
        """
        Predict future traffic conditions

        Args:
            recent_data: Last sequence_length data points
            steps: Number of future steps to predict
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before prediction")

        predictions = []
        current_sequence = recent_data.copy()

        for _ in range(steps):
            # Scale input
            scaled_input = self.scaler.transform(current_sequence)
            scaled_input = scaled_input.reshape(1, self.sequence_length, self.n_features)

            # Predict
            scaled_pred = self.model.predict(scaled_input, verbose=0)

            # Inverse transform
            # Create full feature array for inverse transform
            full_pred = np.zeros((1, self.n_features))
            full_pred[0, :3] = scaled_pred[0]
            pred = self.scaler.inverse_transform(full_pred)[0, :3]

            predictions.append({
                'vehicle_count': max(0, int(pred[0])),
                'congestion': max(0, min(100, float(pred[1]))),
                'speed': max(0, float(pred[2])),
            })

            # Update sequence for next prediction
            new_row = current_sequence[-1:].copy()
            new_row[0, :3] = pred
            current_sequence = np.vstack([current_sequence[1:], new_row])

        return predictions

    def save_model(self, path='models/traffic_lstm.h5'):
        """Save model to disk"""
        if self.model is not None:
            self.model.save(path)
            print(f"[LSTM] Model saved to {path}")

    def load_model(self, path='models/traffic_lstm.h5'):
        """Load model from disk"""
        self.model = tf.keras.models.load_model(path)
        self.is_trained = True
        print(f"[LSTM] Model loaded from {path}")

class CongestionPredictor:
    """Specialized congestion prediction using XGBoost"""

    def __init__(self):
        self.model = None

    def predict_congestion(self, features):
        """
        Predict congestion level based on features

        Args:
            features: dict with keys [hour, day_of_week, weather, events, historical_avg]
        """
        # Simplified prediction logic (would use trained XGBoost model)
        base_congestion = features.get('historical_avg', 50)

        # Time-based adjustments
        hour = features.get('hour', 12)
        if 7 <= hour <= 9 or 17 <= hour <= 19:
            base_congestion *= 1.5
        elif 22 <= hour or hour <= 5:
            base_congestion *= 0.3

        # Day of week adjustment
        day = features.get('day_of_week', 1)
        if day in [0, 6]:  # Weekend
            base_congestion *= 0.7

        # Weather adjustment
        weather = features.get('weather', 'clear')
        if weather in ['rain', 'storm']:
            base_congestion *= 1.3
        elif weather == 'fog':
            base_congestion *= 1.2

        return min(100, max(0, base_congestion))

if __name__ == '__main__':
    # Example usage
    print("MetroSphere AI - Traffic Prediction System")
    print("=" * 50)

    # Create sample data
    np.random.seed(42)
    n_samples = 1000

    data = pd.DataFrame({
        'timestamp': pd.date_range(start='2024-01-01', periods=n_samples, freq='H'),
        'vehicle_count': np.random.randint(1000, 5000, n_samples),
        'congestion': np.random.randint(0, 100, n_samples),
        'speed': np.random.randint(20, 80, n_samples),
        'flow_rate': np.random.randint(500, 2000, n_samples),
        'density': np.random.randint(10, 100, n_samples),
    })

    # Initialize and train model
    predictor = TrafficPredictionModel(sequence_length=24)
    predictor.build_model()

    print("\nTraining model with sample data...")
    history = predictor.train(data, epochs=10, batch_size=16)

    print("\nMaking predictions...")
    recent_data = data[['vehicle_count', 'congestion', 'speed', 'flow_rate', 'density']].values[-24:]
    predictions = predictor.predict(recent_data, steps=6)

    print("\nPredictions for next 6 hours:")
    for i, pred in enumerate(predictions):
        print(f"Hour {i+1}: Vehicles={pred['vehicle_count']}, Congestion={pred['congestion']:.1f}%, Speed={pred['speed']:.1f} km/h")
