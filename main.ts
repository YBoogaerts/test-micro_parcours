input.onButtonPressed(Button.A, function () {
    courseParticipant.inscription_au_parcours(1639685158, "Loup", "toto")
})
input.onButtonPressed(Button.B, function () {
    Parcours.printUser()
})
courseParticipant.setReceiver(function (reponse) {
    serial.writeLine("participant: " + reponse)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    radio.sendNumber(0)
    parcoursLoupGarou.initParcours()
})
radio.setTransmitSerialNumber(true)
