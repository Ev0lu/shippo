import React from 'react'
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Paper,
} from '@mui/material'
import {
  LocalShipping,
  Speed,
  Security,
  TrendingUp,
  Calculate,
  Analytics,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import { RootState } from '../store/store'

const Home: React.FC = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)

  const features = [
    {
      icon: <Calculate fontSize="large" color="primary" />,
      title: 'Умный калькулятор',
      description: 'Автоматический расчет стоимости и сроков доставки от всех ведущих сервисов',
    },
    {
      icon: <Speed fontSize="large" color="primary" />,
      title: 'Быстрый подбор',
      description: 'Мгновенный выбор оптимального варианта на основе ваших приоритетов',
    },
    {
      icon: <Security fontSize="large" color="primary" />,
      title: 'Надежность',
      description: 'Интеграция с проверенными сервисами доставки',
    },
    {
      icon: <Analytics fontSize="large" color="primary" />,
      title: 'Аналитика',
      description: 'Подробная статистика и аналитика по всем доставкам',
    },
  ]

  const services = [
    { name: 'Яндекс.Доставка', logo: '🚚' },
    { name: 'Boxberry', logo: '📦' },
    { name: 'Почта России', logo: '📮' },
    { name: 'СДЭК', logo: '🚛' },
    { name: 'Pony Express', logo: '🐎' },
  ]

  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: 4,
              color: 'white',
              mb: 6,
            }}
          >
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                Smart Delivery
            </Typography>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
              Умный агрегатор сервисов доставки для вашего бизнеса
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, opacity: 0.8, maxWidth: 600, mx: 'auto' }}>
              Автоматически подбираем оптимальные варианты доставки, экономим ваше время и деньги.
              Интеграция с ведущими сервисами доставки России.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!isAuthenticated ? (
                <>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/register')}
                    sx={{
                      backgroundColor: 'white',
                      color: 'primary.main',
                      '&:hover': { backgroundColor: 'grey.100' },
                    }}
                  >
                    Начать бесплатно
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate('/login')}
                    sx={{ borderColor: 'white', color: 'white' }}
                  >
                    Войти
                  </Button>
                </>
              ) : (
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/calculator')}
                  sx={{
                    backgroundColor: 'white',
                    color: 'primary.main',
                    '&:hover': { backgroundColor: 'grey.100' },
                  }}
                >
                  Рассчитать доставку
                </Button>
              )}
            </Box>
          </Box>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ mb: 6 }}>
            Почему выбирают нас?
          </Typography>
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      textAlign: 'center',
                      p: 2,
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                      <Typography variant="h6" component="h3" gutterBottom>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ mb: 6 }}>
            Интегрированные сервисы
          </Typography>
          <Paper
            sx={{
              p: 4,
              background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              borderRadius: 4,
            }}
          >
            <Grid container spacing={3} justifyContent="center">
              {services.map((service, index) => (
                <Grid item key={index}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card
                      sx={{
                        minWidth: 150,
                        textAlign: 'center',
                        backgroundColor: 'white',
                      }}
                    >
                      <CardContent>
                        <Typography variant="h4" sx={{ mb: 1 }}>
                          {service.logo}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {service.name}
                        </Typography>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Box
            sx={{
              textAlign: 'center',
              py: 6,
              mt: 8,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: 4,
              color: 'white',
            }}
          >
            <Typography variant="h4" component="h2" gutterBottom>
              Готовы оптимизировать доставку?
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
              Присоединяйтесь к тысячам предпринимателей, которые уже экономят время и деньги
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate(isAuthenticated ? '/calculator' : '/register')}
              sx={{
                backgroundColor: 'white',
                color: 'primary.main',
                '&:hover': { backgroundColor: 'grey.100' },
              }}
            >
              {isAuthenticated ? 'Рассчитать доставку' : 'Зарегистрироваться'}
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  )
}

export default Home
