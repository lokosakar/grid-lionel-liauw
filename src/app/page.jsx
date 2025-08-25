"use client"

import React from 'react';
import { Row, Col, Typography } from 'antd';
// Removed the direct CSS import to avoid compilation issues.
// For a Next.js project, you would typically import Ant Design's CSS
// in a global stylesheet or a custom App component.

const { Text } = Typography;
const { Title, Paragraph } = Typography;

/**
 * A Next.js page component that demonstrates the Ant Design Grid system.
 * It creates a simple 3-column layout using Row and Col components with placeholder content.
 */
const GridBasic = () => {
  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>Ant Design Grid Layout</Title>
      
      {/* The Row component acts as a container for columns. */}
      <Row
        gutter={16} // Adds horizontal spacing between columns
        style={{ backgroundColor: '#f0f2f5', padding: '16px', borderRadius: '8px' }}
      >
        {/* Column for the Menu. Span value is 6. */}
        <Col span={6}>
          <div style={{ 
            backgroundColor: '#d9d9d9', 
            padding: '24px', 
            borderRadius: '8px' 
          }}>
            <Title level={4}>Menu</Title>
            <Paragraph>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li><a href="#" style={{ color: 'inherit' }}>Home</a></li>
                <li><a href="#" style={{ color: 'inherit' }}>About Us</a></li>
                <li><a href="#" style={{ color: 'inherit' }}>Services</a></li>
                <li><a href="#" style={{ color: 'inherit' }}>Contact</a></li>
              </ul>
            </Paragraph>
          </div>
        </Col>

        {/* Column for the main Content. Span value is 12. */}
        <Col span={12}>
          <div style={{ 
            backgroundColor: '#e6e6e6', 
            padding: '24px', 
            borderRadius: '8px' 
          }}>
            <Title level={4}>Main Content</Title>
            <Paragraph>
              This is the main content area of the page. You can add articles, images, and other media here. The `Col` component with `span={12}` makes this section take up half of the available row space, which is great for readability.
            </Paragraph>
            <Paragraph>
              Here is some more placeholder text to fill the space. The Ant Design Grid system is very flexible and makes it easy to create complex layouts that are also responsive.
            </Paragraph>
          </div>
        </Col>

        {/* Column for the Sidebar. Span value is 6. */}
        <Col span={6}>
          <div style={{ 
            backgroundColor: '#d9d9d9', 
            padding: '24px', 
            borderRadius: '8px' 
          }}>
            <Title level={4}>Sidebar</Title>
            <Paragraph>
              <Text strong>Recent Posts</Text>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li><a href="#" style={{ color: 'inherit' }}>Post 1 Title</a></li>
                <li><a href="#" style={{ color: 'inherit' }}>Post 2 Title</a></li>
                <li><a href="#" style={{ color: 'inherit' }}>Post 3 Title</a></li>
              </ul>
            </Paragraph>
            <Paragraph>
              <Text strong>Advertisements</Text>
              <p>Your ad here!</p>
            </Paragraph>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default GridBasic;
