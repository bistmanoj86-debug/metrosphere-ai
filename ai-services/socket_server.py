import socketio
import random
import time

sio = socketio.Server(cors_allowed_origins='*')
app = socketio.WSGIApp(sio)

@sio.event
def connect(sid, environ):
    print('Client connected:', sid)

@sio.event
def disconnect(sid):
    print('Client disconnected:', sid)

def generate_live_data():
    while True:
        data = {
            "vehicles": random.randint(20000, 30000),
            "traffic": random.randint(20, 80),
            "aqi": random.randint(50, 250),
            "emergencies": random.randint(0, 10),
            "energy": round(random.uniform(3.0, 5.0), 2),
            "water": round(random.uniform(8.0, 15.0), 2),
        }

        sio.emit('city_update', data)
        time.sleep(3)

if __name__ == '__main__':
    import threading
    threading.Thread(target=generate_live_data).start()

    import eventlet
    eventlet.wsgi.server(eventlet.listen(('0.0.0.0', 5001)), app)