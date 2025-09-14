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

const styles = {
    container: {
        maxWidth: '600px',
        margin: '40px auto',
        padding: '32px',
        background: '#fff',
        borderRadius: '16px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        fontFamily: 'Segoe UI, Arial, sans-serif'
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '700',
        marginBottom: '16px',
        color: 'palevioletred'
    },
    info: {
        fontSize: '1.1rem',
        marginBottom: '8px',
        color: '#4a5568'
    },
    description: {
        marginTop: '24px',
        fontSize: '1.15rem',
        lineHeight: '1.7',
        color: '#2d3748'
    }
};

function EventDetails() {
    return (
        <div style={styles.container}>
            <div style={styles.title}>{event.title}</div>
            <div style={styles.info}><strong>Date:</strong> {event.date}</div>
            <div style={styles.info}><strong>Time:</strong> {event.time}</div>
            <div style={styles.info}><strong>Location:</strong> {event.location}</div>
            <div style={styles.description}>{event.description}</div>
        </div>
    );
}

export default EventDetails;