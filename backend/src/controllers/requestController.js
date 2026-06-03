import Request from '../models/Request.js';

export const createRequest = async (req, res) => {
  try {
    const { patientName, patientSymptom, doctorId } = req.body;
    const newRequest = new Request({
      patientName,
      patientSymptom,
      doctorId
    });
    await newRequest.save();
    res.status(201).json(newRequest);
  } catch (error) {
    res.status(500).json({ message: 'Error creating request' });
  }
};

export const getRequests = async (req, res) => {
  try {
    // If a doctor is logged in (mocked), they'd pass their ID
    const { doctorId } = req.query;
    const filter = doctorId ? { doctorId } : {};
    const requests = await Request.find(filter).populate('doctorId');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching requests' });
  }
};

export const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const updatedRequest = await Request.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedRequest) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.json(updatedRequest);
  } catch (error) {
    res.status(500).json({ message: 'Error updating request status' });
  }
};
