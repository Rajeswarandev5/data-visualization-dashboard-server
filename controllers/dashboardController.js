const Data = require('../models/DataModel');

exports.getDashboardData = async (req, res) => {
    try {

        const filters = {};

        if(req.query.region) {
            filters.region = req.query.region;
        }

        if(req.query.topic) {
            filters.topic = req.query.topic;
        }

        if(req.query.country) {
            filters.country = req.query.country;
        }

        const data = await Data.find(filters);

        res.status(200).json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};