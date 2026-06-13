import { Container, Row, Col } from 'react-bootstrap';
import ContactForm from '../components/ContactForm';
import PageHeader from '../components/PageHeader';
import AnimateOnScroll from '../components/AnimateOnScroll';
import './Contact.css';

const contactDetails = [
  { icon: 'geo-alt', title: 'Office', text: <>Kabul<br />Afghanistan</> },
  { icon: 'envelope', title: 'Email', text: 'hello@afghantechsolutions.com' },
  { icon: 'telephone', title: 'Phone', text: '+93 70 123 4567' },
  { icon: 'clock', title: 'Business Hours', text: 'Mon - Fri: 9:00 AM - 6:00 PM' },
];

function Contact() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Tell us about your website, app, or software idea. We will help you plan the right solution."
      />

      <section className="section-padding">
        <Container>
          <Row className="g-5">
            <Col lg={5}>
              <AnimateOnScroll animation="fade-right">
                <div className="contact-info">
                  <h2 className="section-title">Let&apos;s Talk</h2>
                  <p className="contact-info-text">
                    Share what you want to build or improve. We will respond with
                    practical next steps, a clear scope, and the right technical
                    direction.
                  </p>
                  <div className="contact-detail">
                    {contactDetails.map((item, index) => (
                      <AnimateOnScroll
                        key={item.title}
                        animation="fade-up"
                        delay={index * 80}
                        className="contact-detail-item"
                      >
                        <div className="contact-icon">
                          <i className={`bi bi-${item.icon}`}></i>
                        </div>
                        <div>
                          <h5>{item.title}</h5>
                          <p>{item.text}</p>
                        </div>
                      </AnimateOnScroll>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </Col>
            <Col lg={7}>
              <AnimateOnScroll animation="fade-left" delay={150}>
                <ContactForm />
              </AnimateOnScroll>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Contact;
