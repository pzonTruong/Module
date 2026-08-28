import { Typography, Card, Table, Tag } from 'antd';
const { Title } = Typography;

const ContentManagementPage = () => {
  return (
    <div>
      <Title level={3}>Quản lý Nội dung & Quy định</Title>
      <Card><Typography.Paragraph>Tất cả nội dung bài giảng, tài liệu đều tuân thủ chính sách kiểm duyệt của EduPress.</Typography.Paragraph></Card>
    </div>
  );
};
export default ContentManagementPage;