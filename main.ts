led.enable(false)
let strip = neopixel.create(DigitalPin.P7, 4, NeoPixelMode.RGB)
basic.forever(function () {
    for (let index = 0; index <= 3; index++) {
        strip.clear()
        strip.setPixelColor(index, neopixel.colors(NeoPixelColors.Red))
        strip.show()
        basic.pause(100)
    }
    for (let index2 = 0; index2 <= 3; index2++) {
        strip.clear()
        strip.setPixelColor(index2, neopixel.colors(NeoPixelColors.Orange))
        strip.show()
        basic.pause(100)
    }
    for (let index3 = 0; index3 <= 3; index3++) {
        strip.clear()
        strip.setPixelColor(index3, neopixel.colors(NeoPixelColors.Yellow))
        strip.show()
        basic.pause(100)
    }
    for (let index4 = 0; index4 <= 3; index4++) {
        strip.clear()
        strip.setPixelColor(index4, neopixel.colors(NeoPixelColors.Green))
        strip.show()
        basic.pause(100)
    }
    for (let index5 = 0; index5 <= 3; index5++) {
        strip.clear()
        strip.setPixelColor(index5, neopixel.colors(NeoPixelColors.Blue))
        strip.show()
        basic.pause(100)
    }
    for (let index6 = 0; index6 <= 3; index6++) {
        strip.clear()
        strip.setPixelColor(index6, neopixel.colors(NeoPixelColors.Indigo))
        strip.show()
        basic.pause(100)
    }
    for (let index7 = 0; index7 <= 3; index7++) {
        strip.clear()
        strip.setPixelColor(index7, neopixel.colors(NeoPixelColors.Violet))
        strip.show()
        basic.pause(100)
    }
    for (let index8 = 0; index8 <= 3; index8++) {
        strip.clear()
        strip.setPixelColor(index8, neopixel.colors(NeoPixelColors.Purple))
        strip.show()
        basic.pause(100)
    }
    for (let index9 = 0; index9 <= 3; index9++) {
        strip.clear()
        strip.setPixelColor(index9, neopixel.colors(NeoPixelColors.White))
        strip.show()
        basic.pause(100)
    }
})
