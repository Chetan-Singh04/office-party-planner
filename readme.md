# 🎉 Office Party Inventory Dashboard

A modern **Neon-themed Inventory & Vendor Order Management Web App** built using **Flask + HTML + CSS + JavaScript**.
Designed for **event planners**, **office coordinators**, and **party organizers** who want a quick and visually appealing way to manage resources.

---

## ✨ Features

### 🎊 **Neon UI Dashboard**

A clean, glowing neon interface with:

* Glass-card components
* Background image
* Smooth animations
* Modern party-themed look

---

### 📦 **Inventory Management**

* View inventory items
* Add new supplies
* Auto-updating list
* Neon table styling

---

### 🛒 **Vendor Order Tracking**

* View all vendor orders
* Add new vendor purchases
* Organized in glowing cards

---

### ⚡ **Live Interaction (No Refresh Needed)**

All updates (inventory + orders) happen instantly using:

* `fetch()` API calls
* JSON-based communication
* Smooth updates in UI

---

## 📁 Project Structure

```
OFFICE PARTY/
│
├── app.py
│
├── static/
│     ├── style.css
│     ├── app.js
│     └── bg.png
│
└── templates/
      ├── base.html
      └── index.html
```

---

## 🛠️ Tech Stack

| Layer         | Technology                                   |
| ------------- | -------------------------------------------- |
| Backend       | Flask (Python)                               |
| Frontend      | HTML, CSS, JavaScript                        |
| Styling       | Neon theme + Blur glass UI                   |
| API           | JSON REST API                                |
| Hosting Ready | PythonAnywhere / Render / Vercel (via Flask) |

---

## 🚀 Getting Started

### **1. Clone the repository**

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

### **2. Create virtual environment**

```bash
python -m venv .venv
```

### **3. Activate environment**

**Windows:**

```bash
.venv\Scripts\activate
```

**Mac/Linux:**

```bash
source .venv/bin/activate
```

### **4. Install dependencies**

```bash
pip install -r requirements.txt
```

### **5. Run the application**

```bash
python app.py
```

App runs at:

```
http://127.0.0.1:5000/
```

---

## 🔥 API Endpoints

### **GET Inventory**

```
GET /api/inventory
```

### **POST Add Inventory**

```
POST /api/add-inventory
{
  "item": "Chairs",
  "quantity": 50
}
```

### **GET Orders**

```
GET /api/orders
```

### **POST Add Order**

```
POST /api/add-order
{
  "item": "Cake",
  "vendor": "Bakery World"
}
```

---

## 🎨 UI Preview

✔ Neon glow

✔ Dark theme

✔ Background image

✔ Smooth fade-in animations

✔ Party vibes

---

## 💡 Future Enhancements (Optional)

* PDF export of inventory
* Analytics dashboard
* Search & Filters
* Multi-user login
* Cloud database (MongoDB / Firebase)

---
