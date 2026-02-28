import React, { FormEvent, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import contactImg from "../assets/img/contact-img.svg";
import TrackVisibility from "react-on-screen";

interface FormDetails {
    name: string;
    email: string;
    message: string;
}

interface Status {
    success?: boolean;
    message?: string;
}

export default function Contact() {
    const formInitialDetails: FormDetails = {
        name: '',
        email: '',
        message: ''
    };

    const [formDetails, setFormDetails] = useState<FormDetails>(formInitialDetails);
    const [buttonText, setButtonText] = useState<string>('Send');
    const [status, setStatus] = useState<Status>({});

    const onFormUpdate = (category: keyof FormDetails, value: string) => {
        setFormDetails({
            ...formDetails,
            [category]: value
        });
    };

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        setButtonText("Sending...");

        try {
            let response = await fetch(`${process.env.API_URL}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json;charset=utf-8",
                },
                body: JSON.stringify(formDetails),
            });

            setButtonText("Send");
            let result = await response.json();

            setFormDetails(formInitialDetails);

            if (result.code === 200) {
                setStatus({ success: true, message: 'Message sent successfully' });
            } else {
                setStatus({ success: false, message: 'Something went wrong, please try again later.' });
            }
        } catch (error) {
            setButtonText("Send");
            setStatus({ success: false, message: 'Network error, please try again later.' });
        }
    };

    return (
        <section className="contact" id="connect">
            <Container>
                <Row className="align-items-center">
                    <Col size={12} md={6}>
                        <TrackVisibility>
                            {({ isVisible }) =>
                                <img className={isVisible ? "animate__animated animate__zoomIn" : ""} src={contactImg} alt="Contact Us" />
                            }
                        </TrackVisibility>
                    </Col>
                    <Col size={12} md={6}>
                        <div>
                            <h2>Get In Touch</h2>
                            <form onSubmit={handleSubmit}>
                                <Row>
                                    <Col size={12} sm={6} className="px-1">
                                        <input
                                            type="text"
                                            value={formDetails.name}
                                            placeholder="First Name"
                                            onChange={(e) => onFormUpdate('name', e.target.value)}
                                        />
                                    </Col>

                                    <Col size={12} sm={6} className="px-1">
                                        <input
                                            type="email"
                                            value={formDetails.email}
                                            placeholder="Email Address"
                                            onChange={(e) => onFormUpdate('email', e.target.value)}
                                        />
                                    </Col>

                                    <Col size={12} className="px-1">
                                        <textarea
                                            rows={6}
                                            value={formDetails.message}
                                            placeholder="Message"
                                            onChange={(e) => onFormUpdate('message', e.target.value)}
                                        ></textarea>
                                        <button type="submit"><span>{buttonText}</span></button>
                                    </Col>
                                    {
                                        status.message &&
                                        <Col>
                                            <p className={status.success === false ? "danger" : "success"}>
                                                {status.message}
                                            </p>
                                        </Col>
                                    }
                                </Row>
                            </form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}