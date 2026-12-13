import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "data");
const reservationsFile = path.join(dataDir, "reservations.json");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const menuItems = [
  {
    title: "Paneer Butter Masala",
    description: "Creamy tomato gravy, paneer cubes, butter, and naan.",
    category: "indian",
    price: "Rs. 220",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Vegetable Biryani",
    description: "Fragrant rice, mixed vegetables, mint, raita, and pickle.",
    category: "indian",
    price: "Rs. 190",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Thai Noodle Bowl",
    description: "Rice noodles, crunchy vegetables, basil, and chili lime sauce.",
    category: "asian",
    price: "Rs. 240",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Veg Sushi Rolls",
    description: "Seasoned rice, cucumber, avocado, carrot, soy, and wasabi.",
    category: "asian",
    price: "Rs. 260",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&w=500&q=80",
  },
  {
    title: "Alfredo Pasta",
    description: "Cream sauce, herbs, mushrooms, parmesan, and garlic bread.",
    category: "italian",
    price: "Rs. 250",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Citrus Mint Cooler",
    description: "Lemon, orange, mint, soda, and crushed ice.",
    category: "drinks",
    price: "Rs. 120",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80",
  },
];

const timeSlots = ["08:00 AM", "10:00 AM", "01:00 PM", "05:00 PM", "08:00 PM", "10:00 PM"];
const maxBookingsPerSlot = 10;

async function readReservations() {
  try {
    const raw = await fs.readFile(reservationsFile, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

async function writeReservations(reservations) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(reservationsFile, JSON.stringify(reservations, null, 2), "utf-8");
}

const getSlotBookingCount = (reservations, date, time) =>
  reservations.filter((reservation) => reservation.date === date && reservation.time === time).length;

const getAvailableTimeSlots = (reservations, date) =>
  timeSlots.filter((time) => getSlotBookingCount(reservations, date, time) < maxBookingsPerSlot);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "urban-flavors-api" });
});

app.get("/api/menu", (req, res) => {
  res.json(menuItems);
});

app.post("/api/reservations", async (req, res) => {
  try {
    const { name, phone, people, date, time, occasion, message } = req.body;

    if (!name || !phone || !people || !date || !time) {
      return res.status(400).json({ error: "Missing required reservation fields." });
    }

    const today = new Date().toISOString().split("T")[0];
    if (date < today) {
      return res.status(400).json({ error: "Please select today or a future date." });
    }

    if (!timeSlots.includes(time)) {
      return res.status(400).json({ error: "Please choose a valid reservation time." });
    }

    const reservations = await readReservations();
    const bookingCount = getSlotBookingCount(reservations, date, time);

    if (bookingCount >= maxBookingsPerSlot) {
      const alternatives = getAvailableTimeSlots(reservations, date).filter((slot) => slot !== time);

      return res.status(409).json({
        error: `${time} is fully booked for ${date}. Please choose another available time.`,
        alternatives,
        capacity: maxBookingsPerSlot,
      });
    }

    const reservation = {
      id: Date.now(),
      bookingCode: `UF-${String(Date.now()).slice(-6)}`,
      name: String(name).trim(),
      phone: String(phone).trim(),
      people: String(people).trim(),
      date,
      time,
      occasion: occasion ? String(occasion).trim() : "",
      message: message ? String(message).trim() : "",
      createdAt: new Date().toISOString(),
    };

    reservations.push(reservation);
    await writeReservations(reservations);

    return res.status(201).json({ success: true, reservation });
  } catch (err) {
    console.error("Failed to create reservation:", err);
    return res.status(500).json({ error: "Internal server error while saving reservation." });
  }
});

app.get("/api/reservations", async (req, res) => {
  try {
    const { phone } = req.query;
    let reservations = await readReservations();

    if (phone) {
      const normalized = String(phone).replace(/\D/g, "");
      reservations = reservations.filter((item) =>
        String(item.phone).replace(/\D/g, "").includes(normalized)
      );
    }

    reservations.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return res.json(reservations);
  } catch (err) {
    console.error("Failed to load reservations:", err);
    return res.status(500).json({ error: "Unable to load reservations." });
  }
});

app.delete("/api/reservations/:id", async (req, res) => {
  try {
    const targetId = Number(req.params.id);
    const reservations = await readReservations();
    const index = reservations.findIndex((item) => item.id === targetId);

    if (index === -1) {
      return res.status(404).json({ error: "Reservation not found." });
    }

    const [removed] = reservations.splice(index, 1);
    await writeReservations(reservations);

    return res.json({ success: true, cancelled: removed });
  } catch (err) {
    console.error("Failed to cancel reservation:", err);
    return res.status(500).json({ error: "Unable to cancel reservation." });
  }
});

app.get("/api/reservations/availability", async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ error: "Date is required." });
    }

    const reservations = await readReservations();

    return res.json({
      date,
      capacity: maxBookingsPerSlot,
      slots: timeSlots.map((time) => {
        const booked = getSlotBookingCount(reservations, date, time);

        return {
          time,
          booked,
          remaining: Math.max(maxBookingsPerSlot - booked, 0),
          available: booked < maxBookingsPerSlot,
        };
      }),
    });
  } catch (err) {
    console.error("Failed to check availability:", err);
    return res.status(500).json({ error: "Unable to check slot availability." });
  }
});

app.listen(port, () => {
  console.log(`API server is running on http://localhost:${port}`);
});
