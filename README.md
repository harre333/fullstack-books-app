# Books App

# Harris Vukotic

## Beskrivning

Detta är en fullstack-applikation byggd med FastAPI backend och React frontend.
Applikationen låter användaren skapa, läsa, uppdatera och ta bort böcker (CRUD).

---

## Starta backend

cd backend
pip install fastapi uvicorn sqlalchemy pydantic
uvicorn app:app --reload

---

## Starta frontend

cd frontend
npm install
npm run dev

---

## Endpoints

* POST /books
* GET /books
* GET /books/{id}
* PUT /books/{id}
* DELETE /books/{id}
