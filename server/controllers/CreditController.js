const Credit = require("../models/Credit");

exports.create = async (req, res) => {
    const { 
        name, 
        type, 
        description, 
        minSum, 
        maxSum,
        duration,
        percent
    } = req.body;

    if (
        !name ||
        !type ||
        !minSum ||
        !maxSum ||
        !duration ||
        !percent) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        var credit = new Credit();
        credit.name = name;
        credit.type = type;
        credit.description = description;
        credit.minSum = minSum;
        credit.maxSum = maxSum;
        credit.duration = duration;
        credit.percent = percent;
        credit.isDeleted = false;
        await credit.save();

        res.status(201).json({message: "Запись успешно создана"});
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readAll = async (req, res) => {
    try {
        var credits = await Credit.find();

        credits = credits.filter(credit => !credit.isDeleted);

        const creditsWithCategories = await Promise.all(credits.map(async credit => {
            const creditObj = credit.toObject();
            return creditObj;
        }));

        res.status(201).json(creditsWithCategories);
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
        var credit = await Credit.findOne({ _id: id });
        if (!credit) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        const creditWithCategory = credit.toObject();

        res.status(201).json(creditWithCategory);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.update = async (req, res) => {
    const {
        id, 
        name, 
        type, 
        description, 
        minSum, 
        maxSum,
        duration,
        percent
    } = req.body;

    if (!id ||
        !name ||
        !type ||
        !minSum ||
        !maxSum ||
        !duration ||
        !percent) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }
    try {
        var credit = await Credit.findOne({ _id: id });
        if (!credit) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        credit.name = name;
        credit.type = type;
        credit.description = description;
        credit.minSum = minSum;
        credit.maxSum = maxSum;
        credit.duration = duration;
        credit.percent = percent;
        credit = await credit.save();

        const creditWithCategory = credit.toObject();

        res.status(201).json(creditWithCategory);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.delete = async (req, res) => {
    const id = req.params.id;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }
    
    try {
        var credit = await Credit.findOne({ _id: id });
        if (!credit) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        credit.isDeleted = true;
        credit = await credit.save();

        res.status(201).json({message: "Запись успешно удалена"});
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}