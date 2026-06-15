import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Technician from '../models/Technician.js';
import Review from '../models/Review.js';
import BlogPost from '../models/BlogPost.js';
import Appointment from '../models/Appointment.js';
import WarrantyClaim from '../models/WarrantyClaim.js';

export async function seedDatabase() {
  try {
    // 1. Seed Admin User
    const adminCount = await User.countDocuments({ accountType: 'admin' });
    if (adminCount === 0) {
      console.log('Seeding default Admin user...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      await User.create({
        name: 'Cool Zone Manager',
        email: 'admin@coolzone.com',
        phone: '+918139091615',
        whatsappNumber: '+918139091615',
        password: hashedPassword,
        accountType: 'admin',
        isActive: true
      });
      console.log('Admin user seeded: admin@coolzone.com / admin123');
    }

    // 2. Seed Technicians
    const techCount = await Technician.countDocuments();
    if (techCount === 0) {
      console.log('Seeding initial Technicians...');
      const techs = [
        {
          name: 'Muhammed Shafi',
          email: 'shafi@coolzone.com',
          phone: '+919847123456',
          specialization: ['AC Repair & Maintenance', 'AC Emergency Service'],
          isAvailable: true,
          averageRating: 4.9,
          totalAppointments: 142,
          completedAppointments: 139,
          yearsOfExperience: 8,
          certifications: ['HVAC Certified Specialist', 'Cooling Systems Expert'],
          emergencyServiceAvailable: true,
          workingHours: { start: '09:00 AM', end: '09:00 PM' },
          lastLocation: { latitude: 11.0721, longitude: 76.0740, timestamp: new Date() }
        },
        {
          name: 'Sajeesh K.',
          email: 'sajeesh@coolzone.com',
          phone: '+919847654321',
          specialization: ['Refrigerator Repair'],
          isAvailable: true,
          averageRating: 4.8,
          totalAppointments: 98,
          completedAppointments: 95,
          yearsOfExperience: 6,
          certifications: ['Refrigeration Tech Level II'],
          emergencyServiceAvailable: true,
          workingHours: { start: '09:00 AM', end: '09:00 PM' },
          lastLocation: { latitude: 11.0452, longitude: 76.0825, timestamp: new Date() }
        },
        {
          name: 'Faisal Rahman',
          email: 'faisal@coolzone.com',
          phone: '+919847987654',
          specialization: ['Washing Machine Repair'],
          isAvailable: true,
          averageRating: 4.7,
          totalAppointments: 120,
          completedAppointments: 118,
          yearsOfExperience: 7,
          certifications: ['Home Appliance Tech Expert'],
          emergencyServiceAvailable: false,
          workingHours: { start: '09:00 AM', end: '06:00 PM' },
          lastLocation: { latitude: 11.0620, longitude: 76.0680, timestamp: new Date() }
        },
        {
          name: 'Deepak Nair',
          email: 'deepak@coolzone.com',
          phone: '+919495123456',
          specialization: ['AC Repair & Maintenance', 'Refrigerator Repair', 'Washing Machine Repair'],
          isAvailable: true,
          averageRating: 4.9,
          totalAppointments: 210,
          completedAppointments: 208,
          yearsOfExperience: 10,
          certifications: ['Master Repair Specialist', 'All-Appliance Certified'],
          emergencyServiceAvailable: true,
          workingHours: { start: '09:00 AM', end: '09:00 PM' },
          lastLocation: { latitude: 11.0315, longitude: 76.0590, timestamp: new Date() }
        }
      ];
      await Technician.insertMany(techs);
      console.log('Technicians seeded successfully.');
    }

    // 3. Seed Reviews
    const reviewCount = await Review.countDocuments();
    if (reviewCount === 0) {
      console.log('Seeding initial Reviews...');
      const reviews = [
        {
          customerName: 'Rahul K.',
          serviceType: 'AC Repair & Maintenance',
          serviceRating: 5,
          technicianRating: 5,
          reviewTitle: 'Excellent Cooling Resolved!',
          reviewText: 'The team from Cool Zone repaired my leaking AC. Very professional service and reasonable charges.',
          source: 'website',
          isVerified: true,
          isApproved: true
        },
        {
          customerName: 'Anoop G. Krishnan',
          serviceType: 'Washing Machine Repair',
          serviceRating: 4,
          technicianRating: 5,
          reviewTitle: 'Quick and Neat Service',
          reviewText: 'Our washing machine was shaking heavily. The technician came within hours and changed the suspension springs. Highly recommended.',
          source: 'google',
          isVerified: true,
          isApproved: true
        },
        {
          customerName: 'Subaida V.P.',
          serviceType: 'Refrigerator Repair',
          serviceRating: 5,
          technicianRating: 4,
          reviewTitle: 'Saved my food from spoiling!',
          reviewText: 'My double door fridge stopped cooling suddenly. Faisal arrived under 2 hours and fixed the compressor starter relay. Great service.',
          source: 'facebook',
          isVerified: true,
          isApproved: true
        }
      ];
      await Review.insertMany(reviews);
      console.log('Reviews seeded successfully.');
    }

    // 4. Seed Blog Posts
    const blogCount = await BlogPost.countDocuments();
    if (blogCount === 0) {
      console.log('Seeding initial Blog Posts...');
      const blogs = [
        {
          title: 'How to Maintain Your AC in Summer',
          slug: 'how-to-maintain-your-ac-in-summer',
          category: 'AC Maintenance',
          author: 'Muhammed Shafi',
          publishDate: '2026-06-01',
          readingTime: '5 min read',
          excerpt: 'Learn crucial preventive maintenance tips to ensure your air conditioner stays efficient, lowers your electricity bills, and keeps your home ice-cold during the peak summer months.',
          content: 'Summers in Kerala can be incredibly humid and hot, putting a heavy load on your air conditioning unit. Regular upkeep is vital to keep your system running optimally and to prevent sudden breakdowns. Here are the top AC maintenance tips from our experts at Cool Zone:\n\n### 1. Clean or Replace Filters Regularly\nClogged filters restrict airflow, reducing cooling efficiency and putting extra strain on the compressor. Clean filters every two weeks and replace them every 3 months.\n\n### 2. Keep the Outdoor Condenser Coil Clean\nThe outdoor compressor unit needs space to dissipate heat. Keep it free of debris, leaves, and dust. Wash it down gently with a water hose monthly.\n\n### 3. Check the Condensate Drain Line\nA blocked drain line can cause water leakage inside your room. Check if the water is flowing out of the drain pipe properly. You can clear minor blocks by pouring warm water mixed with vinegar through the line.\n\n### 4. Schedule Preventive Maintenance\nGetting a professional check-up once before summer starts can prevent 90% of sudden failures. Our team checks gas levels, electrical components, and coil health to guarantee maximum performance.\n\nCall Cool Zone today at +91 8139091615 to book an AC inspection!',
          comments: [
            {
              name: 'Ramesh Nair',
              text: 'Very useful tips! Cleaning the filter weekly solved my cooling problem. Thank you.',
              date: new Date()
            }
          ]
        },
        {
          title: 'Why Your Refrigerator is Not Cooling Properly',
          slug: 'why-your-refrigerator-is-not-cooling',
          category: 'Troubleshooting',
          author: 'Sajeesh K.',
          publishDate: '2026-05-15',
          readingTime: '4 min read',
          excerpt: 'Is your milk souring or are ice cubes melting? Discover the top 5 common reasons why your refrigerator isn\'t cooling properly and how you can fix them.',
          content: 'A warm refrigerator is a recipe for food spoilage. Before you panic and call a repair service, there are a few simple troubleshooting checks you can perform yourself.\n\n### 1. Check the Thermostat Settings\nSometimes, the thermostat dial gets bumped accidentally when moving groceries. Ensure it is set to the correct cooling level (usually 3°C to 5°C for the fridge, and -18°C for the freezer).\n\n### 2. Inspect the Door Gaskets\nIf the rubber door seal is dirty or torn, warm air will seep inside, causing the fridge to work overtime and fail to cool. Clean the seal with soapy water, and replace it if you notice cracks.\n\n### 3. Clean the Condenser Coils\nCoils located at the back or bottom of the fridge dissipate heat. If they are covered in dust, pet hair, or lint, the fridge won\'t cool efficiently. Vacuum them carefully once every six months.\n\n### 4. Check for Blocked Vents\nInside your freezer, air vents circulate cold air to the fresh food compartment. Blocking these vents with bulky food containers will restrict air circulation.\n\nIf you\'ve checked these issues and your fridge is still warm, it could be a compressor relay or thermostat failure. Contact Cool Zone for same-day service!',
          comments: []
        },
        {
          title: 'Washing Machine Maintenance Guide',
          slug: 'washing-machine-maintenance-guide',
          category: 'General Tips',
          author: 'Faisal Rahman',
          publishDate: '2026-05-28',
          readingTime: '6 min read',
          excerpt: 'Keep your washing machine smelling fresh and spinning smoothly. Read our practical advice on cleaning, load limits, and avoiding mold build-up.',
          content: 'Your washing machine cleans your clothes, but who cleans your washing machine? Over time, detergent scum, hard water minerals, and lint accumulate, leading to foul odors and poor washing performance. Follow these simple steps to keep your machine in top shape:\n\n### 1. Perform a Monthly Tub Clean\nRun an empty hot wash cycle with vinegar or a dedicated washing machine tub cleaner once a month. This kills bacteria, mold, and dissolves soap residues.\n\n### 2. Clean the Detergent Drawer\nRemove the detergent dispenser drawer and scrub away any slimy residue. Soap buildup can clog the inlet valves and prevent water from entering correctly.\n\n### 3. Check and Clean the Lint Filter\nIn front-load and top-load machines, check the drain pump filter or lint trap regularly. Coins, hairpins, and lint collect here, blocking proper drainage.\n\n### 4. Don\'t Overload the Drum\nOverloading puts immense strain on the suspension springs, shock absorbers, and motor drive belt, leading to heavy vibration and premature wear. Fill the drum only up to 3/4 capacity.\n\n### 5. Leave the Door Ajar\nAfter every wash, leave the washing machine door open slightly. This allows the tub to dry completely, preventing musty mold and mildew from growing on the rubber boot gasket.',
          comments: []
        }
      ];
      await BlogPost.insertMany(blogs);
      console.log('Blog posts seeded successfully.');
    }
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
  }
}
