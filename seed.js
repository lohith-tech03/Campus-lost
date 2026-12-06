const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Item = require('./models/Item');
const Claim = require('./models/Claim');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Item.deleteMany({});
    await Claim.deleteMany({});
    console.log('Cleared existing data.');

    // Create users
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@sai.university',
      password: 'admin123',
      phone: '9876543210',
      role: 'admin'
    });

    const user1 = await User.create({
      name: 'Rahul Sharma',
      email: 'rahul@sai.university',
      password: 'password123',
      phone: '9876543211',
      role: 'user'
    });

    const user2 = await User.create({
      name: 'Priya Patel',
      email: 'priya@sai.university',
      password: 'password123',
      phone: '9876543212',
      role: 'user'
    });

    const user3 = await User.create({
      name: 'Arjun Reddy',
      email: 'arjun@sai.university',
      password: 'password123',
      phone: '9876543213',
      role: 'user'
    });

    console.log('Users created.');

    // Create 12 sample items
    const items = await Item.create([
      {
        title: 'MacBook Pro Charger',
        description: 'White 67W USB-C MacBook Pro charger with cable. Lost near the library entrance on the second floor.',
        category: 'Electronics',
        type: 'lost',
        location: 'Library',
        dateLostOrFound: new Date('2026-11-25'),
        status: 'active',
        contactInfo: { name: 'Rahul Sharma', email: 'rahul@sai.university', phone: '9876543211' },
        user: user1._id
      },
      {
        title: 'Blue Backpack with Books',
        description: 'Dark blue Wildcraft backpack containing engineering textbooks and a calculator. Left in the cafeteria.',
        category: 'Bags & Backpacks',
        type: 'lost',
        location: 'Cafeteria',
        dateLostOrFound: new Date('2026-11-26'),
        status: 'active',
        contactInfo: { name: 'Rahul Sharma', email: 'rahul@sai.university', phone: '9876543211' },
        user: user1._id
      },
      {
        title: 'Student ID Card - CSE Department',
        description: 'Found a student ID card belonging to CSE department near the computer lab. Name partially visible.',
        category: 'ID Cards & Documents',
        type: 'found',
        location: 'Computer Lab',
        dateLostOrFound: new Date('2026-11-27'),
        status: 'active',
        contactInfo: { name: 'Priya Patel', email: 'priya@sai.university', phone: '9876543212' },
        user: user2._id
      },
      {
        title: 'Wireless Earbuds - Samsung Galaxy Buds',
        description: 'Black Samsung Galaxy Buds in a white charging case. Found on a bench near the auditorium.',
        category: 'Electronics',
        type: 'found',
        location: 'Auditorium',
        dateLostOrFound: new Date('2026-11-24'),
        status: 'active',
        contactInfo: { name: 'Priya Patel', email: 'priya@sai.university', phone: '9876543212' },
        user: user2._id
      },
      {
        title: 'Car Keys with Honda Keychain',
        description: 'Set of car keys with a silver Honda keychain and two other keys. Lost somewhere between parking and main building.',
        category: 'Keys',
        type: 'lost',
        location: 'Parking Area',
        dateLostOrFound: new Date('2026-11-28'),
        status: 'active',
        contactInfo: { name: 'Arjun Reddy', email: 'arjun@sai.university', phone: '9876543213' },
        user: user3._id
      },
      {
        title: 'Physics Textbook - HC Verma',
        description: 'HC Verma Concepts of Physics Vol 1. Has my name written on the first page in blue pen.',
        category: 'Books',
        type: 'lost',
        location: 'Science Block',
        dateLostOrFound: new Date('2026-11-23'),
        status: 'active',
        contactInfo: { name: 'Arjun Reddy', email: 'arjun@sai.university', phone: '9876543213' },
        user: user3._id
      },
      {
        title: 'Red Water Bottle - Milton',
        description: 'Red Milton stainless steel water bottle, 1 litre. Found near the sports complex entrance.',
        category: 'Water Bottles',
        type: 'found',
        location: 'Sports Complex',
        dateLostOrFound: new Date('2026-11-26'),
        status: 'active',
        contactInfo: { name: 'Rahul Sharma', email: 'rahul@sai.university', phone: '9876543211' },
        user: user1._id
      },
      {
        title: 'Prescription Glasses - Ray-Ban',
        description: 'Black Ray-Ban prescription glasses in a brown leather case. Lost in the main building corridor.',
        category: 'Accessories',
        type: 'lost',
        location: 'Main Building',
        dateLostOrFound: new Date('2026-11-27'),
        status: 'active',
        contactInfo: { name: 'Priya Patel', email: 'priya@sai.university', phone: '9876543212' },
        user: user2._id
      },
      {
        title: 'Denim Jacket - Levis',
        description: 'Blue Levis denim jacket, medium size. Found hanging on a chair in the student center.',
        category: 'Clothing',
        type: 'found',
        location: 'Student Center',
        dateLostOrFound: new Date('2026-11-25'),
        status: 'active',
        contactInfo: { name: 'Arjun Reddy', email: 'arjun@sai.university', phone: '9876543213' },
        user: user3._id
      },
      {
        title: 'Cricket Bat - SG',
        description: 'SG English Willow cricket bat with red grip. Left at the sports complex after a practice match.',
        category: 'Sports Equipment',
        type: 'lost',
        location: 'Sports Complex',
        dateLostOrFound: new Date('2026-11-22'),
        status: 'active',
        contactInfo: { name: 'Rahul Sharma', email: 'rahul@sai.university', phone: '9876543211' },
        user: user1._id
      },
      {
        title: 'USB Drive - 32GB SanDisk',
        description: 'Black SanDisk 32GB USB drive with a red lanyard attached. Found in the admin office lobby.',
        category: 'Electronics',
        type: 'found',
        location: 'Admin Office',
        dateLostOrFound: new Date('2026-11-28'),
        status: 'active',
        contactInfo: { name: 'Priya Patel', email: 'priya@sai.university', phone: '9876543212' },
        user: user2._id
      },
      {
        title: 'Hostel Room Key - Block A',
        description: 'Single silver key with blue plastic tag labeled A-204. Lost near Hostel Block A entrance.',
        category: 'Keys',
        type: 'lost',
        location: 'Hostel Block A',
        dateLostOrFound: new Date('2026-11-29'),
        status: 'active',
        contactInfo: { name: 'Arjun Reddy', email: 'arjun@sai.university', phone: '9876543213' },
        user: user3._id
      }
    ]);

    console.log(`${items.length} sample items created.`);

    // Create a sample claim
    await Claim.create({
      item: items[2]._id, // Student ID Card
      claimant: user1._id,
      description: 'This is my student ID card. My student number is CSE2024015 and my photo is on the card. I lost it on Monday while rushing to class.',
      status: 'pending'
    });

    console.log('Sample claim created.');

    console.log('\n========================================');
    console.log('  Database seeded successfully!');
    console.log('========================================');
    console.log('\nTest Accounts:');
    console.log('  Admin:  admin@sai.university / admin123');
    console.log('  User 1: rahul@sai.university / password123');
    console.log('  User 2: priya@sai.university / password123');
    console.log('  User 3: arjun@sai.university / password123');
    console.log('========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
