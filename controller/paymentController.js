import axios from "axios";
import Payment from "../model/paymentModel.js";
import Job from "../model/jobModel.js";

// INITIALIZE PAYMENT
export const initializePayment = async (req, res) => {
  try {
    const { jobId, amount, email } = req.body;

    // FIND JOB
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // PAYSTACK PAYMENT INIT
    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email,
        amount: amount * 100,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // SAVE PAYMENT
    const payment = await Payment.create({
      client: req.user.id,
      freelancer: job.client,
      job: jobId,
      amount,
      reference: response.data.data.reference,
    });

    res.status(200).json({
      message: "Payment initialized",
      authorization_url:
        response.data.data.authorization_url,
      payment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};