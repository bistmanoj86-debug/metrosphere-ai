import cv2
import numpy as np
from ultralytics import YOLO
import torch
from datetime import datetime
import json
import os

class VehicleDetectionSystem:
    def __init__(self, model_path='yolov8n.pt'):
        """Initialize YOLOv8 vehicle detection system"""
        self.device = 'cuda' if torch.cuda.is_available() else 'cpu'
        self.model = YOLO(model_path)
        self.model.to(self.device)

        # Vehicle classes of interest
        self.vehicle_classes = {
            2: 'car',
            3: 'motorcycle',
            5: 'bus',
            7: 'truck',
        }

        # Tracking data
        self.vehicle_counts = {
            'car': 0,
            'motorcycle': 0,
            'bus': 0,
            'truck': 0,
            'total': 0,
        }

        self.detection_history = []
        print(f"[YOLOv8] Vehicle Detection System initialized on {self.device}")

    def detect_vehicles(self, frame, conf_threshold=0.25):
        """Detect vehicles in a frame"""
        results = self.model(frame, conf=conf_threshold, verbose=False)

        detections = []
        for result in results:
            boxes = result.boxes
            for box in boxes:
                cls = int(box.cls[0])
                if cls in self.vehicle_classes:
                    x1, y1, x2, y2 = box.xyxy[0].cpu().numpy()
                    conf = float(box.conf[0])

                    detections.append({
                        'class': self.vehicle_classes[cls],
                        'confidence': conf,
                        'bbox': [int(x1), int(y1), int(x2), int(y2)],
                        'center': [int((x1+x2)/2), int((y1+y2)/2)],
                        'timestamp': datetime.now().isoformat(),
                    })

        return detections

    def process_video_stream(self, video_source=0, save_output=False, output_path='output.mp4'):
        """Process video stream for vehicle detection"""
        cap = cv2.VideoCapture(video_source)

        if save_output:
            fourcc = cv2.VideoWriter_fourcc(*'mp4v')
            fps = int(cap.get(cv2.CAP_PROP_FPS)) or 30
            width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
            height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
            out = cv2.VideoWriter(output_path, fourcc, fps, (width, height))

        frame_count = 0

        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break

            # Detect vehicles
            detections = self.detect_vehicles(frame)

            # Update counts
            self._update_counts(detections)

            # Draw detections
            annotated_frame = self._draw_detections(frame, detections)

            # Add overlay info
            annotated_frame = self._add_overlay(annotated_frame)

            if save_output:
                out.write(annotated_frame)

            frame_count += 1

            # Display
            cv2.imshow('MetroSphere AI - Vehicle Detection', annotated_frame)

            if cv2.waitKey(1) & 0xFF == ord('q'):
                break

        cap.release()
        if save_output:
            out.release()
        cv2.destroyAllWindows()

        return self.vehicle_counts

    def _update_counts(self, detections):
        """Update vehicle counts"""
        current_counts = {key: 0 for key in self.vehicle_counts}

        for det in detections:
            vehicle_type = det['class']
            if vehicle_type in current_counts:
                current_counts[vehicle_type] += 1
            current_counts['total'] += 1

        self.vehicle_counts = current_counts

        self.detection_history.append({
            'timestamp': datetime.now().isoformat(),
            'counts': current_counts.copy(),
        })

    def _draw_detections(self, frame, detections):
        """Draw bounding boxes and labels"""
        for det in detections:
            x1, y1, x2, y2 = det['bbox']
            cls = det['class']
            conf = det['confidence']

            color_map = {
                'car': (0, 255, 0),
                'motorcycle': (255, 165, 0),
                'bus': (0, 0, 255),
                'truck': (255, 0, 255),
            }
            color = color_map.get(cls, (255, 255, 255))

            cv2.rectangle(frame, (x1, y1), (x2, y2), color, 2)

            label = f"{cls}: {conf:.2f}"
            label_size, _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 2)
            cv2.rectangle(frame, (x1, y1 - label_size[1] - 10), (x1 + label_size[0], y1), color, -1)
            cv2.putText(frame, label, (x1, y1 - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 2)

        return frame

    def _add_overlay(self, frame):
        """Add information overlay"""
        overlay = frame.copy()
        h, w = frame.shape[:2]

        cv2.rectangle(overlay, (10, 10), (300, 150), (0, 0, 0), -1)
        cv2.addWeighted(overlay, 0.7, frame, 0.3, 0, frame)

        y_offset = 35
        cv2.putText(frame, "MetroSphere AI - Traffic Monitor", (20, y_offset), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 255), 2)
        y_offset += 25
        cv2.putText(frame, f"Total Vehicles: {self.vehicle_counts['total']}", (20, y_offset), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)
        y_offset += 25
        cv2.putText(frame, f"Cars: {self.vehicle_counts['car']} | Buses: {self.vehicle_counts['bus']}", (20, y_offset), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)
        y_offset += 25
        cv2.putText(frame, f"Trucks: {self.vehicle_counts['truck']} | Motorcycles: {self.vehicle_counts['motorcycle']}", (20, y_offset), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)

        return frame

    def get_analytics(self):
        """Get detection analytics"""
        return {
            'current_counts': self.vehicle_counts,
            'history': self.detection_history[-100:],
            'timestamp': datetime.now().isoformat(),
        }

if __name__ == '__main__':
    detector = VehicleDetectionSystem()
    print("Starting vehicle detection... Press 'q' to quit")
    counts = detector.process_video_stream(video_source=0, save_output=False)
    print(f"Final counts: {counts}")
