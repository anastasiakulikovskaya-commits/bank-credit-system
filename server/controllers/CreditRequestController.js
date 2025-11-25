const Credit = require("../models/Credit");
const ProfileInfo = require("../models/ProfileInfo");
const CreditRequest = require("../models/CreditRequest");

exports.create = async (req, res) => {
    const { 
        creditId,
        accountId,
        description, 
        sum
    } = req.body;

    if (!creditId || !accountId || !sum) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    const profileInfo = await ProfileInfo.findOne({ accountId: accountId });
    if (!profileInfo) {
        res.status(400).json({ keyword: "ACCOUNT", message: "Записи не существует" });
        return;
    }

    const credit = await Credit.findOne({ _id: creditId });
    if (!credit) {
        res.status(400).json({ keyword: "CREDIT", message: "Записи не существует" });
        return;
    }

    try {
        var creditRequest = new CreditRequest();
        creditRequest.creditId = creditId;
        creditRequest.profileId = profileInfo._id;
        creditRequest.date = new Date();
        creditRequest.state = "NEW";
        creditRequest.description = description;
        creditRequest.sum = sum;

        await creditRequest.save();

        res.status(201).json({message: "Запись успешно создана"});
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readAll = async (req, res) => {
    try {
        var requests = await CreditRequest.find();

        const requestsWithCreditsAndProfiles = await Promise.all(requests.map(async request => {
            const requestObj = request.toObject();

            const credit = await Credit.findOne({ _id: request.creditId });
            requestObj.credit = credit;

            const profileInfo = await ProfileInfo.findOne({ _id: request.profileId });
            requestObj.profileInfo = profileInfo;

            return requestObj;
        }));

        res.status(201).json(requestsWithCreditsAndProfiles);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readById = async (req, res) => {
    const id = req.params.id;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        var request = await CreditRequest.findOne({ _id: id });
        if (!request) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        const requestObj = request.toObject();

        const credit = await Credit.findOne({ _id: request.creditId });
        requestObj.credit = credit;

        const profileInfo = await ProfileInfo.findOne({ _id: request.profileId });
        requestObj.profileInfo = profileInfo;

        res.status(201).json(requestObj);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readByAccountId = async (req, res) => {
    const id = req.params.id;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        const profileInfo = await ProfileInfo.findOne({ accountId: id });

        var requests = await CreditRequest.find({profileId: profileInfo._id});

        const requestsWithCreditsAndProfiles = await Promise.all(requests.map(async request => {
            const requestObj = request.toObject();

            const credit = await Credit.findOne({ _id: request.creditId });
            requestObj.credit = credit;

            requestObj.profileInfo = profileInfo;

            return requestObj;
        }));

        res.status(201).json(requestsWithCreditsAndProfiles);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.update = async (req, res) => {
    const {
        id, 
        state
    } = req.body;

    if (!id || !state) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }
    try {
        var request = await CreditRequest.findOne({ _id: id });
        if (!request) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        request.state = state;
        request = await request.save();

        const requestObj = request.toObject();

        const credit = await Credit.findOne({ _id: request.creditId });
        requestObj.credit = credit;

        const profileInfo = await ProfileInfo.findOne({ _id: request.profileId });
        requestObj.profileInfo = profileInfo;

        res.status(201).json(requestObj);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}