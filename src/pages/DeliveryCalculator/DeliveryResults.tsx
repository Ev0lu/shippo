import React from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Grid,
  LinearProgress,
  Button,
  Rating,
  Divider,
} from '@mui/material'
import {
  LocalShipping,
  AccessTime,
  AttachMoney,
  Star,
  TrendingUp,
  CheckCircle,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import { DeliveryOption } from '../../types/delivery'

interface DeliveryResultsProps {
  results: DeliveryOption[]
}

const DeliveryResults: React.FC<DeliveryResultsProps> = ({ results }) => {
  const getServiceIcon = (service: string) => {
    const icons: { [key: string]: string } = {
      yandex: '🚚',
      boxberry: '📦',
      russian_post: '📮',
      cdek: '🚛',
      pony_express: '🐎',
    }
    return icons[service] || '📦'
  }

  const getServiceColor = (service: string) => {
    const colors: { [key: string]: string } = {
      yandex: '#FF0000',
      boxberry: '#00A0E3',
      russian_post: '#0039A6',
      cdek: '#FF6B00',
      pony_express: '#8B4513',
    }
    return colors[service] || '#666'
  }

  const formatScore = (score: number) => {
    return Math.round(score * 100)
  }

  const getScoreColor = (score: number) => {
    if (score >= 0.9) return 'success'
    if (score >= 0.7) return 'warning'
    return 'error'
  }

  return (
    <Box>
      <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3 }}>
        Варианты доставки
      </Typography>

      <Grid container spacing={3}>
        {results.map((option, index) => (
          <Grid item xs={12} key={option.service}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                sx={{
                  border: index === 0 ? '2px solid #4CAF50' : '1px solid #e0e0e0',
                  position: 'relative',
                  overflow: 'visible',
                }}
              >
                {index === 0 && (
                  <Chip
                    icon={<CheckCircle />}
                    label="Лучший выбор"
                    color="success"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: 16,
                      fontWeight: 'bold',
                    }}
                  />
                )}

                <CardContent sx={{ pt: index === 0 ? 4 : 2 }}>
                  <Grid container spacing={2} alignItems="center">
                    {/* Иконка и название сервиса */}
                    <Grid item xs={12} sm={3}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h4">
                          {getServiceIcon(option.service)}
                        </Typography>
                        <Box>
                          <Typography variant="h6" component="h3" gutterBottom>
                            {option.serviceName}
                          </Typography>
                          <Chip
                            label={`${formatScore(option.score)}%`}
                            color={getScoreColor(option.score) as any}
                            size="small"
                            icon={<TrendingUp />}
                          />
                        </Box>
                      </Box>
                    </Grid>

                    {/* Стоимость */}
                    <Grid item xs={12} sm={2}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" component="div" color="primary" gutterBottom>
                          {option.cost} ₽
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Стоимость
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Сроки доставки */}
                    <Grid item xs={12} sm={2}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" component="div" gutterBottom>
                          {option.deliveryTimeMin}-{option.deliveryTimeMax} дн.
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Срок доставки
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Рейтинг надежности */}
                    <Grid item xs={12} sm={2}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Rating
                          value={option.reliability}
                          precision={0.1}
                          readOnly
                          size="small"
                        />
                        <Typography variant="body2" color="text.secondary">
                          Надежность
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Покрытие */}
                    <Grid item xs={12} sm={2}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body1" component="div" gutterBottom>
                          {Math.round(option.coverage * 100)}%
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Покрытие
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Кнопка выбора */}
                    <Grid item xs={12} sm={1}>
                      <Button
                        variant="contained"
                        size="small"
                        fullWidth
                        sx={{ minWidth: 'auto' }}
                      >
                        Выбрать
                      </Button>
                    </Grid>
                  </Grid>

                  {/* Прогресс-бар для score */}
                  <Box sx={{ mt: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Общий рейтинг
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatScore(option.score)}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={option.score * 100}
                      color={getScoreColor(option.score) as any}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Итоговая информация */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card sx={{ mt: 4, backgroundColor: 'primary.light', color: 'white' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              💡 Рекомендация
            </Typography>
            <Typography variant="body2">
              Мы рекомендуем {results[0]?.serviceName} как оптимальный вариант для вашей доставки. 
              Этот сервис показал наилучший результат по сочетанию цены, скорости и надежности 
              согласно вашим приоритетам.
            </Typography>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  )
}

export default DeliveryResults
