import mongoose from 'mongoose';
import Appointment from '../Models/appointmentModel.js';
import { sendEmail } from '../Services/notificationServices.js';
export const createAppointment = async (req, res) => {

    const { fullName, email, appointmentDate, appointmentTime, message } = req.body;

    try {
        const newAppointment = new Appointment({
            fullName,
            email,
            appointmentDate,
            appointmentTime,
            message
        });

        await newAppointment.save();
        await sendEmail(req.body.email, "Congratulations!Your appointment has been confirmed")
        res.status(201).json({ message: 'Appointment created successfully', appointment: newAppointment });
    } catch (error) {
        res.status(400).json({ message: 'Error creating appointment', error: error.message });
    }
};


export const getAppointmentById = async (req, res) => {
    const { id } = req.params; // Extract the ID from request parameters

    // Check if the ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: 'Invalid appointment ID format' });
    }

    try {
        const appointment = await Appointment.findById(id); // Fetch appointment by ID

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving appointment', error: error.message });
    }
};

export const getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find(); // Fetch all appointments from MongoDB
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving appointments', error: error.message });
    }
};

export const updateAppointment = async (req, res) => {
    const { id } = req.params;
    const { fullName, email, appointmentDate, appointmentTime, message, status } = req.body;

    try {
        const updatedAppointment = await Appointment.findByIdAndUpdate(
            id,
            { fullName, email, appointmentDate, appointmentTime, message, },
            { new: true, runValidators: true } // Return the updated document
        );
        if (updatedAppointment) {
            await sendEmail(
                req.body.email,
                `Congratulations! Your appointment has been confirmed`,
                `Dear ${req.body.fullName}, your appointment has been successfully confirmed. We look forward to seeing you!`);

        }


        if (!updatedAppointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json({ message: 'Appointment updated successfully', appointment: updatedAppointment });
    } catch (error) {
        res.status(400).json({ message: 'Error updating appointment', error: error.message });
    }
};



export const deleteAppointment = async (req, res) => {
    const { id } = req.params; // Get the appointment ID from the URL parameter

    // Check if the ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: 'Invalid appointment ID format' });
    }

    try {
        const deletedAppointment = await Appointment.findByIdAndDelete(id); // Delete the appointment

        if (!deletedAppointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json({ message: 'Appointment deleted successfully', appointment: deletedAppointment });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting appointment', error: error.message });
    }
};


