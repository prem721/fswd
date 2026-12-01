const http = require('http');
const url = require('url');
const EventEmitter = require('events');

let patients = [
  { id: 1, name: 'Ravi',  room: '101', type: 'ICU' },
  { id: 2, name: 'Anita', room: '102', type: 'General' },
  { id: 3, name: 'Kiran', room: '101', type: 'ICU' },
];

// ---------- Events module ----------
const emitter = new EventEmitter();
emitter.on('patientAdmitted', (patient) => {
  console.log(`Event: patientAdmitted -> ${patient.name} in room ${patient.room}`);
});

// ---------- Callback-based admission ----------
function admitPatient(data, callback) {
  setTimeout(() => {
    if (!data.name || !data.room || !data.type) return callback(new Error('name, room and type are required'));
    const patient = { id: patients.length + 1, ...data };
    patients.push(patient);
    callback(null, patient);
  }, 300);
}

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  const path = parsed.pathname;
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(obj));
  };

  // /health-check
  if (path === '/health-check') {
    send(200, { status: 'Hospital API is running' });
  }
  // /patients?room=101&type=ICU   (URL module filter)
  else if (path === '/patients' && req.method === 'GET') {
    const { room, type } = parsed.query;
    let result = patients;
    if (room) result = result.filter((p) => p.room === room);
    if (type) result = result.filter((p) => p.type.toLowerCase() === type.toLowerCase());
    send(200, result);
  }
  // POST /admit   body: {"name":"Sneha","room":"103","type":"General"}
  else if (path === '/admit' && req.method === 'POST') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      admitPatient(JSON.parse(body), (err, patient) => {
        if (err) return send(400, { error: err.message });
        emitter.emit('patientAdmitted', patient);
        send(201, patient);
      });
    });
  } else {
    send(404, { message: 'Not Found' });
  }
});

server.listen(3000, () => console.log('Hospital server running on http://localhost:3000'));
