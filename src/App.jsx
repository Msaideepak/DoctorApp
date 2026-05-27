import Navbar from './components/Navbar';
import Section from './components/Section';
import Doctorcard from './components/Doctorcard';
import Footer from './components/Footer';
import Adddoctor from './components/Adddoctor';

export default function App() {
  return (
    <div>
      <Navbar />

      <Section />

      <div className="doctorcontainer">
        <Doctorcard name='deepak' specialization='Psychology' gender='male' />
        <Doctorcard name='sandeep' specialization='Heart' gender='male' />
        <Doctorcard name='saikumar' specialization='Muscles' gender='male' />
        <Doctorcard name='vasu' specialization='Ent' gender='male' />
        <Doctorcard name='teja' specialization='Bones' gender='male' />
      </div>
    <Adddoctor/>
      <Footer />
    </div>
  );
}