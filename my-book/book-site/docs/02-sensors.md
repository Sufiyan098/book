---
title: "Sensors and Perception"
sidebar_position: 2
---

# Sensors and Perception

This chapter surveys common sensors used in humanoid robotics and physical AI systems: IMUs, force/torque sensors, cameras, LiDAR, and haptic sensors. It also introduces sensor fusion, calibration, and perception pipelines.

### Example: IMU integration snippet

```python
# Example IMU read (pseudocode)
def read_imu(bus):
    raw = bus.read()  # raw acceleration and gyro
    accel = calibrate(raw.accel)
    gyro = calibrate(raw.gyro)
    return filter_state(accel, gyro)
```
