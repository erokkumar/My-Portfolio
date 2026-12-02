import React from 'react';
import '../../pages/Service/ServicesPage.css'
import { Link } from 'react-router-dom';
import { ButtomGet } from '../ButtomGet/ButtomGet';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const Service = () => (
    <section className="servicios" id="servicios">
        <h2 className="heading">
            <FormattedMessage
                id='services'
                defaultMessage='Services'
            />
        </h2>
        <div className="row">
            <div className="columns" data-aos="fade-up" data-aos-delay="200">
                <i className="fas fa-code"></i>
                <h3>
                    <FormattedMessage
                        id='design'
                        defaultMessage='Backend Development'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='design-info'
                        defaultMessage='Secure, scalable APIs using Java Spring Boot Node.js and Database design & optimization (MySQL, PostgreSQL, MongoDB) Authentication, authorization, and payment integration.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="300">
                <i className="fa fa-comments" aria-hidden="true"></i>
                <h3>
                    <FormattedMessage
                        id='development'
                        defaultMessage='AI Agent Development'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='development-info'
                        defaultMessage='I design and build custom AI Agents that can understand natural language, automate workflows, and provide intelligent assistance across different platforms. Smart conversational agents for websites, WhatsApp, and social media.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="400">
                <i className="fa fa-file-code"></i>
                <h3>
                    <FormattedMessage
                        id='marketing'
                        defaultMessage='Full-Stack Solutions'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='marketing-info'
                        defaultMessage='I provide end-to-end full-stack development, delivering complete digital products tailored to your business needs. From crafting seamless frontend experiences to building secure backend systems and designing optimized databases, I handle the entire development cycle.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="500">
                <i className="fas fa-wrench"></i>
                <h3>
                    <FormattedMessage
                        id='maintenance'
                        defaultMessage='Web maintenance'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='maintenance-info'
                        defaultMessage='I provide ongoing website maintenance and support to ensure your applications remain secure, fast, and up-to-date. From fixing bugs to adding new features, I help businesses keep their digital presence reliable and optimized.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="600">
                <i className="fa fa-database" aria-hidden="true"></i>
                <h3>
                    <FormattedMessage
                        id='seo'
                        defaultMessage='Database Design & Management'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='seo-info'
                        defaultMessage='I specialize in designing, optimizing, and managing databases that power secure and scalable applications. With expertise in both SQL and NoSQL systems, I ensure data is structured, reliable, and easily accessible for business insights.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="700">
                <i className="fa fa-cloud" aria-hidden="true"></i>
                <h3>
                    <FormattedMessage
                        id='optimization'
                        defaultMessage='Cloud Services'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='optimization-info'
                        defaultMessage='I help businesses leverage the power of the cloud to build secure, scalable, and cost-effective solutions. From deployment to monitoring, I ensure applications run smoothly and efficiently on modern cloud platforms.'
                    />
                </p>
            </div>
        </div>
        <div className='portafolio-btn'>
            <Link to="/service">
                <ButtomGet/>
            </Link>
        </div>
    </section>
);

export default React.memo(Service);
