import React from 'react';

const event = {
    title: 'Hackathon 2024',
    date: 'June 15, 2024',
    time: '10:00 AM - 6:00 PM',
    location: 'Tech Innovation Center, Downtown',
    description: `Join us for an exciting day of coding, collaboration, and creativity! 
    Whether you're a seasoned developer or just starting out, this hackathon is the perfect opportunity to learn, network, and build something amazing. 
    Food, swag, and prizes await!`
};

function EventDetails() {
    return (
        <div className="event-details">
            <div className="event-details-title">{event.title}</div>
            <div className="event-details-info"><strong>Date:</strong> {event.date}</div>
            <div className="event-details-info"><strong>Time:</strong> {event.time}</div>
            <div className="event-details-info"><strong>Location:</strong> {event.location}</div>
            <div className="event-details-description">{event.description}</div>
        </div>
    );
}

export default EventDetails;