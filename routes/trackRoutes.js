const router = require('express').Router()
const trackController = require('../controllers/tracks.js')

router.post('/', trackController.createTrack)
router.get('/', trackController.getTracks)
router.get('/:id', trackController.showTrack)
router.put('/:id', trackController.updateTrack)
router.delete('/:id', trackController.deleteTrack)

module.exports = router