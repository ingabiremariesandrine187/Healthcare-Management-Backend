import Pharmacy from '../Models/pharmacyModel.js';

export const createPharmacy = async (req, res) => {
    const { name, location, coordinates } = req.body;

    try {
        const newPharmacy = new Pharmacy({ name, location, coordinates });
        await newPharmacy.save();
        res.status(201).json({ message: 'Pharmacy added', pharmacy: newPharmacy });
    } catch (error) {
        res.status(400).json({ message: 'Error adding pharmacy', error });
    }
};
