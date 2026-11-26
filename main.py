def on_forever():
    mecanumRobotV2.set_led(LedCount.LEFT, LedState.ON)
    mecanumRobotV2.set_led(LedCount.RIGHT, LedState.ON)
    basic.pause(1000)
    mecanumRobotV2.set_led(LedCount.LEFT, LedState.OFF)
    mecanumRobotV2.set_led(LedCount.RIGHT, LedState.OFF)
basic.forever(on_forever)

