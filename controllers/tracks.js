const Track = require('../models/track.js') // importing the track model

// function for creating a track
const createTrack = async (req, res) => {
    try {
        const createdTrack = await Track.create(req.body)
        res.status(201).json(createdTrack)
    } catch (error) {
        console.log(error)
        res.status(500).json({error: error.message})
    }
}

// function for getting all the tracks
const getTracks = async (req, res) => {
    try {
        const allTracks = await Track.find()
        if (allTracks) {
            res.status(200).json(allTracks)
        } else {
            res.status(204)
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({error: error.message})
    }
}

// function for getting details of one track
const showTrack = async (req, res) => {
    try {
        const track = await Track.findById(req.params.id)
        if (track) {
            res.status(200).json(track)
        } else {
            res.status(404)
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({error: error.message})
    }
}

// function for deleting track
const deleteTrack = async (req, res) => {
    try {
        const track = await Track.findByIdAndDelete(req.params.id)
        if (track) {
            res.status(200).json(track)
        } else {
            res.status(404)
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({error: error.message})
    }
}

// function for updating a track
const updateTrack = async (req, res) => {
    try {
        const track = await Track.findByIdAndUpdate(req.params.id, req.body, {new:true})
        if (track) {
            res.status(200).json(track)
        } else {
            res.status(404)
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({error: error.message})
    }
}

// then you should export all the functions
module.exports = {
    createTrack,
    getTracks,
    showTrack,
    deleteTrack,
    updateTrack
}