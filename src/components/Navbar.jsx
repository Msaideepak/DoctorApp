import './Styles.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Doctor Appointment</h2>

      <ul>
        <li>Home</li>
        <li>Doctors</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}