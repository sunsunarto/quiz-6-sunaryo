'use client';

import { Layout, Breadcrumb, Card, Typography, Row, Col, Divider, Menu, Space } from 'antd';
import Link from 'next/link';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

export default function Profile() {
  return (
    <Layout>
      <Content>
        <Menu mode="horizontal" theme="dark" defaultSelectedKeys={['profile']}>
            <Menu.Item key="home">
            <Link href="/">Home</Link>
                </Menu.Item>
            <Menu.Item key="profile">
                <Link href="/Profile">Profile</Link>
            </Menu.Item>
        </Menu>
      </Content>

      <Content style={{ padding: '0 50px', marginTop: 64 }}>
        <Breadcrumb style={{ marginBottom: 16 }}>
          <Breadcrumb.Item>
            <Link href="/">Home</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Profile</Breadcrumb.Item>
        </Breadcrumb>

        <Row justify="center">
          <Col xs={24} sm={20} md={16} lg={12}>
            <Card
              title={<Title level={4}>Sunaryo</Title>}
              bordered={false}
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
            >
              <Paragraph>hello, i am sunaryo from SMK Tri ratna that learn about Software Engineer. </Paragraph>


              <Divider />
              <Text strong>Grade</Text> <Text>11</Text><br />
              <Text strong>Hobbies</Text> <Text>Simulaotr game, coding, pyschology and aviation</Text><br />
              <Text strong>Motifation</Text>
              <Paragraph>I believe that every challenge is a runway—an invitation to accelerate, lift off, and rise above limitations. Like aviation, life demands precision, vision, and trust in your instruments. I'm driven by the idea that altitude isn't just about height—it's about perspective. Whether navigating turbulence or cruising at peak performance, I strive to stay focused, resilient, and ready to chart new horizons. The sky isn't the limit—it's just the beginning.</Paragraph>
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
}
