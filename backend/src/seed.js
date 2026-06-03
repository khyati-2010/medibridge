import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Doctor from './models/Doctor.js';
import Request from './models/Request.js';

dotenv.config();

const dummyDoctors = [
  { name: 'Dr. Alice Smith', specialty: 'Cardiologist', experience: 10, imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200' },
  { name: 'Dr. Bob Johnson', specialty: 'Dermatologist', experience: 5, imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200' },
  { name: 'Dr. Carol White', specialty: 'Neurologist', experience: 15, imageUrl: 'https://images.unsplash.com/photo-1594824436998-ef775e533c3e?auto=format&fit=crop&q=80&w=200&h=200' },
  { name: 'Dr. David Lee', specialty: 'Cardiologist', experience: 8, imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200' },
  { name: 'Dr. Emily Chen', specialty: 'Pediatrician', experience: 12, imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200' },
  { name: 'Dr. Frank Moore', specialty: 'Orthopedic', experience: 20, imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200' },
  { name: 'Dr. Grace Kelly', specialty: 'General Practitioner', experience: 3, imageUrl: 'https://images.unsplash.com/photo-1594824436998-ef775e533c3e?auto=format&fit=crop&q=80&w=200&h=200' }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medibridge')
  .then(async () => {
    console.log('Connected to DB for seeding');
    
    // Clear existing
    await Doctor.deleteMany(); 
    await Request.deleteMany();

    // Insert doctors
    const insertedDoctors = await Doctor.insertMany(dummyDoctors);
    console.log('Dummy doctors inserted successfully.');

    // Create dummy requests for the first doctor (Dr. Alice Smith)
    const drAliceId = insertedDoctors[0]._id;
    
    const dummyRequests = [
      {
        patientName: 'John Doe',
        patientSymptom: 'Experiencing mild chest pain and shortness of breath.',
        doctorId: drAliceId,
        status: 'pending'
      },
      {
        patientName: 'Mary Sue',
        patientSymptom: 'Routine checkup for heart palpitations.',
        doctorId: drAliceId,
        status: 'pending'
      },
      {
        patientName: 'James Bond',
        patientSymptom: 'Follow-up on high blood pressure.',
        doctorId: drAliceId,
        status: 'accepted'
      }
    ];

    await Request.insertMany(dummyRequests);
    console.log('Dummy requests inserted successfully.');

    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
