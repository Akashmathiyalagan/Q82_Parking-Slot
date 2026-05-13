import { useState } from 'react';

export default function App() {
  const [slots, setSlots] = useState(Array(20).fill(null));

  const park = (e) => {
    e.preventDefault();
    const num = e.target.num.value;
    const type = e.target.type.value;
    const slotSelection = e.target.slotIdx.value;

    if (!num) return alert("Please enter a vehicle number!");
    if (slots.some(s => s && s.num === num)) return alert("Vehicle is already parked!");

    let emptyIdx = slotSelection !== "" ? Number(slotSelection) : slots.indexOf(null);
    if (emptyIdx === -1) return alert("Parking is completely full!");
    if (slots[emptyIdx] !== null) return alert("Selected slot is already occupied!");

    const newSlots = [...slots];
    newSlots[emptyIdx] = { 
      num, 
      type, 
      timeStr: new Date().toLocaleTimeString(),
      timestamp: Date.now()
    };
    setSlots(newSlots);
    e.target.reset();
  };

  const exit = (index) => {
    const vehicle = slots[index];
    const durationMs = Date.now() - vehicle.timestamp;
    const hours = Math.ceil(durationMs / (1000 * 60 * 60)); // Minimum 1 hour charge
    
    let rate = 10; // Car
    if (vehicle.type === 'Bike') rate = 5;
    if (vehicle.type === 'Truck') rate = 20;
    const fee = hours * rate;

    // Use alert box for the parking receipt
    alert(
      `--- PARKING RECEIPT ---\n` +
      `Vehicle: ${vehicle.num} (${vehicle.type})\n` +
      `Duration: ${hours} hour(s)\n` +
      `Total Fee: $${fee}`
    );

    // Free the slot
    const newSlots = [...slots];
    newSlots[index] = null; 
    setSlots(newSlots);
  };

  const used = slots.filter(Boolean).length;

  return (
    <div className="container">
      <h1>Simple Parking Tracker</h1>
      <p>Slots Total: 20 | Available: {20 - used} | Occupied: {used}</p>

      <form onSubmit={park}>
        <input name="num" placeholder="Vehicle Number" />
        <select name="type">
          <option>Car</option>
          <option>Bike</option>
          <option>Truck</option>
        </select>
        <select name="slotIdx">
          <option value="">-- Auto Assign --</option>
          {slots.map((v, i) => !v && <option key={i} value={i}>Slot S{i + 1}</option>)}
        </select>
        <button type="submit">Park Vehicle</button>
      </form>

      <div className="grid">
        {slots.map((v, i) => (
          <div key={i} className={`slot ${v ? 'used' : 'free'}`}>
            <b>S{i + 1}</b>
            <div>{v ? v.num : 'Free'}</div>
          </div>
        ))}
      </div>

      <h3>Active Vehicles</h3>
      <table>
        <tbody>
          <tr><th>Slot</th><th>Vehicle</th><th>Type</th><th>Parked At</th><th>Action</th></tr>
          {slots.map((v, i) => v && (
            <tr key={i}>
              <td>S{i + 1}</td><td>{v.num}</td><td>{v.type}</td><td>{v.timeStr}</td>
              <td><button onClick={() => exit(i)}>Checkout</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
