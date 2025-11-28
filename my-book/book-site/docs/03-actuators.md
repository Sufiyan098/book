---
title: "Actuators and Mechanical Design"
sidebar_position: 3
---

# Actuators and Mechanical Design

This chapter explains actuator types (motors, series elastic actuators, hydraulic actuators), gear trains, torque control, and mechanical design decisions that influence agility, weight, and energy efficiency.

### Example torque control loop (pseudocode)

```python
def torque_control(desired_torque, sensor_feedback, actuator):
    # compute control output based on a PID controller
    error = desired_torque - sensor_feedback.torque
    output = pid_controller.update(error)
    actuator.apply(output)
```
