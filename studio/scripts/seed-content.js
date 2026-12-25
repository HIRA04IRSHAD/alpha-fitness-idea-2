// Copies the text and photos that the website shows today into Sanity, so the Studio starts filled in.
//
// Run it once from the studio folder, while logged in to Sanity:
//   npx sanity exec scripts/seed-content.js --with-user-token
//
// Safe to run again: it never changes or deletes anything you have already made in the Studio.
// A section that already has content is skipped, and photos are not uploaded twice.

import {createReadStream} from 'node:fs'
import {basename, dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const assets = resolve(here, '../../assets')
const key = (i) => `k${i + 1}`
const withKeys = (list) => list.map((x, i) => ({_key: key(i), ...x}))

/* ---------- what the site shows today ---------- */

export const singletons = {
  siteSettings: {
    headlineTop: 'Get strong',
    headlineBottom: 'in Pilibhit',
    lead: 'Strength, cardio and personal training at Alpha Fitness by Harsh Tomar',
    reviewsHeadline: 'Best gym in Pilibhit',
    reviewsLead: 'Rohit Patel on Google, where 58 of the 64 reviews give all five stars. The gym scores 4.8 out of 5.',
    googleRating: '4.8 on Google from 64 reviews',
  },
  prices: {
    tiers: withKeys([
      {_type: 'tier', name: 'Silver', includes: 'Strength floor', month1: 1500, month3: 4000, month6: 7500, month12: 12000},
      {_type: 'tier', name: 'Gold', includes: 'Strength floor and cardio', month1: 2500, month3: 6500, month6: 11000, month12: 18000},
      {_type: 'tier', name: 'Platinum', includes: 'Strength floor, cardio, diet plan and steam bath', month1: 3500, month3: 9000, month6: 15000, month12: 25000},
    ]),
    pt4: 15000,
    pt12: 40000,
    extras: [
      '10% off for couples who join together',
      'You can freeze your plan when you need a break',
      "Ladies' batches with a certified female coach",
    ],
    offer: {name: 'New Year offer', until: '2027-01-15', off3: 10, off6: 15, off12: 20, extraWeeks: 2},
  },
  hours: {
    morningOpen: '6:00',
    morningClose: '11:00',
    eveningOpen: '17:30',
    eveningClose: '22:00',
    note: 'On festival days, call before you come',
  },
  trainer: {
    name: 'Harsh Tomar',
    role: 'Owner and coach at Alpha Fitness',
    highlight: 'One client went from 107 kg to 95 kg in 5 months of personal training here',
    facts: withKeys([
      {_type: 'fact', label: 'Certified by', value: 'ISSA, the International Sports Sciences Association'},
      {_type: 'fact', label: 'Coaches', value: 'Training and nutrition'},
      {_type: 'fact', label: 'Personal training', value: 'One to one, for 4 or 12 weeks'},
      {_type: 'fact', label: 'Contest prep', value: 'Level 1 certificate from Team Boss Fitness Academy'},
    ]),
    photo: {image: 'harsh-tomar.webp'},
    photoCaption: 'Harsh, left, with his contest prep certificate',
    photoAlt: 'Harsh Tomar pointing at a framed certificate with his name on it, next to the man presenting it',
    team: [
      'Rehan Usmani, an athlete from Pilibhit, joined as a trainer in April 2026. The photo is from his welcome post.',
      "Ladies' batches have a certified female coach.",
    ],
    teamPhoto: {image: 'team.webp'},
    teamPhotoAlt: 'Four men in white shirts in front of the neon Alpha Fitness lion, three of them in the gym polo',
  },
  contact: {
    address: 'S Tower, 1st floor, Pilibhit City Center, near Reliance Smart Point, Pilibhit 262001',
    shortAddress: 'S Tower, Pilibhit City Center, Pilibhit',
    mapsUrl: 'https://maps.app.goo.gl/WJwdQtp3mwnAosBg6',
    phones: withKeys([
      {_type: 'phone', number: '91190 90679', whatsapp: true},
      {_type: 'phone', number: '98706 30040', whatsapp: true},
    ]),
    whatsapp: '91190 90679',
    instagram: 'alpha_fitness_pbt',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61567520555210',
    email: 'alphafitnesspbt@gmail.com',
  },
}

export const lists = {
  // Starter questions for the Ask us helper, from facts already on the site
  faq: [
    {question: 'Can I freeze my plan?', keywords: ['freeze', 'pause', 'break', 'hold', 'rok*', 'band karna'], answer: 'Yes, you can freeze your plan when you need a break.', quick: true},
    {question: 'Is there a discount for couples?', keywords: ['couple*', 'husband', 'wife', 'partner', 'pati', 'patni', 'together'], answer: 'Yes, couples who join together get 10% off.', quick: false},
    {question: 'Do you offer online training?', keywords: ['online', 'home', 'ghar', 'remote', 'video'], answer: "Yes, Alpha Fitness also coaches online when you can't come in.", quick: false},
  ],
  program: [
    {title: 'Strength floor', description: 'Benches, dumbbells up to 50 kg and plate-loaded machines, in every plan'},
    {title: 'Cardio', description: 'Treadmills, stair climber, cross trainer and bikes, in Gold and Platinum'},
    {title: 'Personal training', description: 'One-to-one coaching with your own training and diet plan, for 4 or 12 weeks'},
    {title: "Ladies' batches", description: 'Train with other women and a certified female coach'},
    {title: 'Online training', description: "Coaching from Alpha Fitness when you can't come in"},
  ],
  galleryPhoto: [
    {image: {image: 'gym-dumbbells.webp'}, caption: 'Two full sets of dumbbells, up to 50 kg', alt: 'Two long racks of dumbbells at Alpha Fitness'},
    {image: {image: 'gym-open-floor.webp'}, caption: 'Open floor with battle ropes and medicine balls', alt: 'Open wooden floor at Alpha Fitness with battle ropes, medicine balls and mirrors'},
    {image: {image: 'gym-washroom.webp'}, caption: 'Washrooms and RO drinking water', alt: 'Washroom at Alpha Fitness with a gold wall, a lit round mirror, a basin and an RO water machine'},
  ],
  review: [
    {name: 'Nav Agarwal', summary: 'Lost fat training here, and found the place clean'},
    {name: 'Krati Maheshwari', summary: 'Rates the equipment and the trainers, and finds it motivating'},
    {name: 'Hammad Tarique', summary: 'Enjoyed it, and thinks it suits people who love fitness'},
  ],
  result: [
    {
      title: '12 kg lighter in 5 months',
      text: 'Personal training with Harsh.',
      before: {image: 'member-1-before.webp'},
      beforeKg: '107 kg',
      after: {image: 'member-1-after.webp'},
      afterKg: '95 kg',
      postUrl: 'https://www.instagram.com/alpha_fitness_pbt/p/Dc6gf_PzpPo/',
    },
    {
      title: '11 kg lighter',
      text: 'Shared by the gym in July 2026.',
      before: {image: 'member-2-before.webp'},
      beforeKg: '64 kg',
      after: {image: 'member-2-after.webp'},
      afterKg: '53 kg',
      postUrl: 'https://www.instagram.com/alpha_fitness_pbt/p/Da4btOfxnUV/',
    },
  ],
}

/* ---------- copying it in ---------- */

// Every {image: 'file.webp'} becomes an uploaded Sanity image.
async function withImages(value, upload) {
  if (Array.isArray(value)) return Promise.all(value.map((v) => withImages(v, upload)))
  if (value && typeof value === 'object') {
    if (typeof value.image === 'string' && Object.keys(value).length === 1) {
      const id = await upload(value.image)
      return {_type: 'image', asset: {_type: 'reference', _ref: id}}
    }
    const out = {}
    for (const [k, v] of Object.entries(value)) out[k] = await withImages(v, upload)
    return out
  }
  return value
}

export async function seed(client, log = console.log) {
  const uploaded = new Map()
  const upload = async (file) => {
    if (!uploaded.has(file)) {
      const asset = await client.assets.upload('image', createReadStream(resolve(assets, file)), {filename: basename(file)})
      uploaded.set(file, asset._id)
    }
    return uploaded.get(file)
  }

  const existing = new Set(await client.fetch('*[!(_id in path("_.**"))]._id'))
  const taken = (id) => existing.has(id) || existing.has('drafts.' + id)
  const typesWithContent = new Set(await client.fetch('array::unique(*[!(_id in path("_.**"))]._type)'))
  const tx = client.transaction()
  let made = 0

  for (const [type, fields] of Object.entries(singletons)) {
    if (taken(type)) {
      log(`Skipped ${type}: it already has content in the Studio.`)
      continue
    }
    tx.create({_id: type, _type: type, ...(await withImages(fields, upload))})
    made++
  }

  for (const [type, items] of Object.entries(lists)) {
    if (typesWithContent.has(type)) {
      log(`Skipped ${type}: it already has content in the Studio.`)
      continue
    }
    for (const [i, fields] of items.entries()) {
      tx.create({_id: `seed-${type}-${i + 1}`, _type: type, order: i + 1, ...(await withImages(fields, upload))})
      made++
    }
  }

  if (!made) {
    log('Nothing to copy: every section already has content.')
    return 0
  }
  await tx.commit()
  log(`Copied ${made} documents and ${uploaded.size} photos into Sanity. Open the Studio to see them.`)
  return made
}

// Run by `npx sanity exec`. The import is inside so this file can also be tested without Sanity.
if (!process.env.SEED_TEST) {
  import('sanity/cli')
    .then(({getCliClient}) => seed(getCliClient({apiVersion: '2025-02-19'})))
    .catch((err) => {
      console.error('Could not copy the content: ' + err.message)
      process.exitCode = 1
    })
}
