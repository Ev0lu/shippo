import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Avatar,
  LinearProgress,
  IconButton,
  Tooltip,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  LocalShipping,
  Assessment,
  Inventory,
  ShoppingCart,
  People,
  UploadFile,
  AutoAwesome,
  Speed,
  Analytics,
  Download,
  CloudUpload,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { mockDeliveryOptions } from '@/shared/mocks';

const StatCard = ({ 
  title, 
  value, 
  subtitle, 
  icon, 
  color, 
  trend, 
  onClick,
  variant = 'default'
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
  onClick?: () => void;
  variant?: 'default' | 'featured' | 'action';
}) => (
  <motion.div
    whileHover={{ y: -5, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.2 }}
  >
    <Card
      sx={{
        height: '100%',
        cursor: onClick ? 'pointer' : 'default',
        background: variant === 'featured' 
          ? `linear-gradient(135deg, ${color}15 0%, ${color}25 100%)`
          : variant === 'action'
          ? `linear-gradient(135deg, ${color}20 0%, ${color}30 100%)`
          : 'white',
        border: variant === 'featured' 
          ? `2px solid ${color}40`
          : variant === 'action'
          ? `2px solid ${color}50`
          : '1px solid rgba(0, 0, 0, 0.1)',
        boxShadow: variant === 'featured'
          ? `0 8px 32px ${color}20`
          : variant === 'action'
          ? `0 8px 32px ${color}25`
          : '0 4px 20px rgba(0, 0, 0, 0.08)',
        '&:hover': {
          boxShadow: onClick 
            ? variant === 'featured'
              ? `0 12px 40px ${color}30`
              : variant === 'action'
              ? `0 12px 40px ${color}35`
              : '0 8px 30px rgba(0, 0, 0, 0.12)'
            : undefined,
        },
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: `${color}20`,
              color: color,
              width: 56,
              height: 56,
              mr: 2,
            }}
          >
            {icon}
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: color }}>
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          </Box>
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          {title}
        </Typography>
        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <TrendingUp sx={{ color: 'success.main', fontSize: 16, mr: 0.5 }} />
            <Typography variant="caption" color="success.main" sx={{ fontWeight: 600 }}>
              {trend}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  </motion.div>
);

const QuickActionCard = ({ 
  title, 
  description, 
  icon, 
  color, 
  onClick,
  badge
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
  badge?: string;
}) => (
  <motion.div
    whileHover={{ y: -3, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.2 }}
  >
    <Card
      sx={{
        height: '100%',
        cursor: 'pointer',
        background: `linear-gradient(135deg, ${color}10 0%, ${color}20 100%)`,
        border: `1px solid ${color}30`,
        boxShadow: `0 4px 20px ${color}15`,
        '&:hover': {
          boxShadow: `0 8px 30px ${color}25`,
        },
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3, textAlign: 'center' }}>
        {badge && (
          <Chip
            label={badge}
            size="small"
            sx={{
              bgcolor: `${color}30`,
              color: color,
              fontWeight: 600,
              mb: 2,
            }}
          />
        )}
        <Avatar
          sx={{
            bgcolor: `${color}20`,
            color: color,
            width: 64,
            height: 64,
            mx: 'auto',
            mb: 2,
          }}
        >
          {icon}
        </Avatar>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>
    </Card>
  </motion.div>
);

const RecentOrders = ({ navigate }: { navigate: any }) => (
  <Card sx={{ height: '100%', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Последние заказы
        </Typography>
        <Button
          variant="outlined"
          size="small"
          onClick={() => navigate('/orders')}
          sx={{ borderRadius: 2 }}
        >
          Все заказы
        </Button>
      </Box>
      <Box sx={{ space: 2 }}>
        {[
          { id: '#1234', product: 'Куртка зимняя', status: 'В доставке', progress: 75 },
          { id: '#1235', product: 'Джинсы', status: 'Обработка', progress: 45 },
          { id: '#1236', product: 'Футболка', status: 'Доставлено', progress: 100 },
        ].map((order, index) => (
          <Box key={order.id} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {order.id}
              </Typography>
              <Chip
                label={order.status}
                size="small"
                sx={{
                  bgcolor: order.status === 'Доставлено' ? 'success.100' : 
                          order.status === 'В доставке' ? 'info.100' : 'warning.100',
                  color: order.status === 'Доставлено' ? 'success.700' : 
                         order.status === 'В доставке' ? 'info.700' : 'warning.700',
                }}
              />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {order.product}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={order.progress}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: 'grey.200',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 3,
                  bgcolor: order.status === 'Доставлено' ? 'success.main' : 
                          order.status === 'В доставке' ? 'info.main' : 'warning.main',
                },
              }}
            />
          </Box>
        ))}
      </Box>
    </CardContent>
  </Card>
);

const PopularServices = ({ navigate }: { navigate: any }) => (
  <Card sx={{ height: '100%', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Популярные сервисы
        </Typography>
        <Button
          variant="outlined"
          size="small"
          onClick={() => navigate('/calculator')}
          sx={{ borderRadius: 2 }}
        >
          Рассчитать
        </Button>
      </Box>
      <Box sx={{ space: 2 }}>
                 {mockDeliveryOptions.slice(0, 3).map((service, index) => (
           <Box key={service.service} sx={{ mb: 2 }}>
             <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
               <Typography variant="body2" sx={{ fontWeight: 600 }}>
                 {service.service}
               </Typography>
               <Typography variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
                 {service.cost} ₽
               </Typography>
             </Box>
             <Typography variant="caption" color="text.secondary">
               {service.deliveryTime}
             </Typography>
           </Box>
         ))}
      </Box>
    </CardContent>
  </Card>
);

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants}>
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Добро пожаловать!
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Автоматизируйте доставку ваших товаров с помощью умных алгоритмов и массовых отправок
            </Typography>
          </Box>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
            Быстрые действия
          </Typography>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <QuickActionCard
                title="Одиночная отправка"
                description="Отправить один товар"
                icon={<LocalShipping />}
                color="#667eea"
                onClick={() => navigate('/calculator')}
                badge="Быстро"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <QuickActionCard
                title="Массовая отправка"
                description="Загрузить Excel с товарами"
                icon={<UploadFile />}
                color="#f093fb"
                onClick={() => navigate('/bulk-shipping')}
                badge="Эффективно"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <QuickActionCard
                title="Автоматизация"
                description="Настроить правила доставки"
                icon={<AutoAwesome />}
                color="#4facfe"
                onClick={() => navigate('/automation')}
                badge="Умно"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <QuickActionCard
                title="Аналитика"
                description="Посмотреть статистику"
                icon={<Analytics />}
                color="#43e97b"
                onClick={() => navigate('/statistics')}
                badge="Детально"
              />
            </Grid>
          </Grid>
        </motion.div>

        {/* Statistics */}
        <motion.div variants={itemVariants}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
            Статистика
          </Typography>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Всего отправок"
                value="1,247"
                subtitle="За этот месяц"
                icon={<LocalShipping />}
                color="#667eea"
                trend="+12% с прошлого месяца"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Экономия"
                value="₽89,450"
                subtitle="На доставке"
                icon={<TrendingUp />}
                color="#43e97b"
                trend="+8% с прошлого месяца"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Товаров в работе"
                value="156"
                subtitle="Активные отправки"
                icon={<Inventory />}
                color="#f093fb"
                trend="+23% с прошлого месяца"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Средний рейтинг"
                value="4.8"
                subtitle="Удовлетворенность"
                icon={<People />}
                color="#4facfe"
                trend="+0.2 с прошлого месяца"
              />
            </Grid>
          </Grid>
        </motion.div>

        {/* Featured Stats */}
        <motion.div variants={itemVariants}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <StatCard
                title="Массовые отправки"
                value="89"
                subtitle="Excel файлов обработано"
                icon={<UploadFile />}
                color="#f093fb"
                trend="+45% с прошлого месяца"
                variant="featured"
                onClick={() => navigate('/bulk-shipping')}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StatCard
                title="Автоматизация"
                value="94%"
                subtitle="Процессов автоматизировано"
                icon={<AutoAwesome />}
                color="#4facfe"
                trend="+6% с прошлого месяца"
                variant="featured"
                onClick={() => navigate('/automation')}
              />
            </Grid>
          </Grid>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <RecentOrders navigate={navigate} />
            </Grid>
            <Grid item xs={12} md={6}>
              <PopularServices navigate={navigate} />
            </Grid>
          </Grid>
        </motion.div>
      </motion.div>
    </Box>
  );
};

export default Dashboard;
