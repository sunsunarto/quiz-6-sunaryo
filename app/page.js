"use client"
import { Layout, Typography, Button, Divider, Breadcrumb, Menu } from 'antd';
import Link from 'next/link';
const { Content } = Layout;
const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <Layout>
      <Content>
        <Menu mode="horizontal" theme="dark" defaultSelectedKeys={['home']}>
            <Menu.Item key="home">
            <Link href="/">Home</Link>
                </Menu.Item>
            <Menu.Item key="profile">
                <Link href="/Profile">Profile</Link>
            </Menu.Item>
        </Menu>
      </Content>
      <Content>
        <Breadcrumb>
          <Breadcrumb.Item>{<Link href="/">Home</Link>}</Breadcrumb.Item>
        </Breadcrumb>
      </Content>

      <Divider></Divider>

      <Content style={{ padding: '0 50px', marginTop: 64 }}>
        <div className="site-layout-content">
          <Title level={2}>Welcome to the Home Page</Title>
          <Paragraph>
            This is the starting point of your app. Use the navigation menu to explore other pages like your Profile.
          </Paragraph>
        </div>
      </Content>
    </Layout>
  );
}
