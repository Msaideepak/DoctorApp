import './Styles.css';

export default function Section() {
  return (
    <section className="section">
      <div>
        <h1>Mr. Doctor</h1>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Unde ducimus, incidunt numquam, quidem tempora,
          aut dolore quia vero aliquam.
        </p>
      </div>

      <div>
        <img
          src="https://max-website20-images.s3.ap-south-1.amazonaws.com/medium_National_Doctors_Day_2025_1_cf4aae7872.jpg"
          alt="doctor"
          width="300"
        />
      </div>
    </section>
  );
}