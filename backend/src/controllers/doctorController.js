import Doctor from '../models/Doctor.js';

export const getDoctors = async (req, res) => {
  try {
    const { specialty } = req.query;
    let query = { availability: true };
    if (specialty) {
      // Case-insensitive specialty search
      query.specialty = { $regex: specialty, $options: 'i' };
    }
    const doctors = await Doctor.find(query);
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctors' });
  }
};
