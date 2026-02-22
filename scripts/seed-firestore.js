/**
 * Firestore Seed Script for Arqua
 *
 * Usage:
 * 1. Install firebase-admin: npm install firebase-admin
 * 2. Download your Firebase service account key from:
 *    Firebase Console > Project Settings > Service Accounts > Generate New Private Key
 * 3. Save it as serviceAccountKey.json in this directory
 * 4. Run: node seed-firestore.js
 */

const admin = require('firebase-admin')
const path = require('path')

const serviceAccount = require(path.join(__dirname, 'serviceAccountKey.json'))

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
})

const db = admin.firestore()

const zones = [
  {
    id: 'SF-001',
    name: 'Mission District',
    city: 'San Francisco, CA',
    latitude: 37.7599,
    longitude: -122.4148,
    averageTaste: 3.8,
    averageOdor: 4.0,
    averageSanitary: 4.2,
    totalRatings: 12,
  },
  {
    id: 'SF-002',
    name: 'Sunset District',
    city: 'San Francisco, CA',
    latitude: 37.7527,
    longitude: -122.4945,
    averageTaste: 4.1,
    averageOdor: 4.3,
    averageSanitary: 4.5,
    totalRatings: 8,
  },
  {
    id: 'SF-003',
    name: 'Financial District',
    city: 'San Francisco, CA',
    latitude: 37.7946,
    longitude: -122.3999,
    averageTaste: 3.5,
    averageOdor: 3.7,
    averageSanitary: 3.9,
    totalRatings: 15,
  },
  {
    id: 'SF-004',
    name: 'Castro',
    city: 'San Francisco, CA',
    latitude: 37.7609,
    longitude: -122.435,
    averageTaste: 4.4,
    averageOdor: 4.6,
    averageSanitary: 4.7,
    totalRatings: 6,
  },
  {
    id: 'SF-005',
    name: 'Richmond District',
    city: 'San Francisco, CA',
    latitude: 37.7799,
    longitude: -122.4654,
    averageTaste: 0,
    averageOdor: 0,
    averageSanitary: 0,
    totalRatings: 0,
  },
]

async function seed() {
  console.log('Seeding Firestore with test zones...\n')

  for (const zone of zones) {
    const { id, ...data } = zone
    await db.collection('zones').doc(id).set(data)
    console.log(`  Created zone: ${zone.name} (${id})`)
  }

  console.log(`\nDone! ${zones.length} zones seeded.`)
  process.exit(0)
}

seed().catch((error) => {
  console.error('Seed failed:', error)
  process.exit(1)
})
