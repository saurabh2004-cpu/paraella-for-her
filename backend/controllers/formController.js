import mongoose from "mongoose";
import formModel from "../models/formModel.js";
import { sendAdminEmail } from "../utils/sendEmail.js";

//  Create form
export const createForm = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      service,
      specialization,
      hospitalName,
      preferredCourse,
      message,
      pageUrl,
    } = req.body || {};

    if (!firstName || !lastName || !phone || !message || !pageUrl) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing!",
      });
    }

    const form = await formModel.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email?.trim(),
      phone: phone.trim(),
      service: service?.trim(),
      specialization: specialization?.trim(),
      hospitalName: hospitalName?.trim(),
      preferredCourse: preferredCourse?.trim(),
      message: message.trim(),
      pageUrl: pageUrl.trim(),
    });


    sendAdminEmail(form).catch((err) =>
      console.error("Email sending failed:", err.message),
    );

    return res.status(201).json({
      success: true,
      message: "Form submitted successfully",
      form,
    });
  } catch (error) {
    console.error("Create Form error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//  Get all forms
export const getAllForms = async (req, res) => {
  try {
    const forms = await formModel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: forms.length,
      forms,
    });
  } catch (error) {
    console.error("Get Forms error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single form
export const getFormById = async (req, res) => {
  try {
    const { formId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(formId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid form ID",
      });
    }

    const form = await formModel.findById(formId);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    return res.status(200).json({
      success: true,
      form,
    });
  } catch (error) {
    console.error("Get Form error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete form
export const deleteForm = async (req, res) => {
  try {
    const { formId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(formId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid form ID",
      });
    }

    const form = await formModel.findById(formId);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    await form.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Form deleted successfully",
    });
  } catch (error) {
    console.error("Delete Form error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
