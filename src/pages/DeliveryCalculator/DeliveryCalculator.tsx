import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Slider,
  Button,
  Alert,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useDelivery } from '@/features/delivery';
import { mockCities, mockDeliveryRequest } from '@/shared/mocks';
import { LoadingSpinner } from '@/shared/ui/LoadingSpinner';

export const DeliveryCalculator: React.FC = () => {
  const [formData, setFormData] = useState(mockDeliveryRequest);
  const { options, isLoading, error, calculateDelivery } = useDelivery();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculateDelivery(formData);
  };

  const handleChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev: typeof formData) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSliderChange = (field: 'priceWeight' | 'timeWeight') => (_: Event, value: number | number[]) => {
    setFormData((prev: typeof formData) => ({ ...prev, [field]: value as number }));
  };

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h4" gutterBottom>
          Калькулятор доставки
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Рассчитайте стоимость и сроки доставки для вашего товара
        </Typography>
      </motion.div>

      <Grid container spacing={4}>
        {/* Форма расчета */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Параметры товара
                </Typography>
                
                <Box component="form" onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Вес (кг)"
                        type="number"
                        value={formData.weight}
                        onChange={handleChange('weight')}
                        inputProps={{ step: 0.1, min: 0 }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Длина (см)"
                        type="number"
                        value={formData.length}
                        onChange={handleChange('length')}
                        inputProps={{ min: 0 }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Ширина (см)"
                        type="number"
                        value={formData.width}
                        onChange={handleChange('width')}
                        inputProps={{ min: 0 }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Высота (см)"
                        type="number"
                        value={formData.height}
                        onChange={handleChange('height')}
                        inputProps={{ min: 0 }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        select
                        label="Откуда"
                        value={formData.fromCity}
                        onChange={handleChange('fromCity')}
                        SelectProps={{ native: true }}
                      >
                        {mockCities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        select
                        label="Куда"
                        value={formData.toCity}
                        onChange={handleChange('toCity')}
                        SelectProps={{ native: true }}
                      >
                        {mockCities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </TextField>
                    </Grid>
                  </Grid>

                  <Box sx={{ mt: 3 }}>
                    <Typography variant="h6" gutterBottom>
                      Приоритеты
                    </Typography>
                    <Box sx={{ mb: 2 }}>
                      <Typography gutterBottom>Цена: {formData.priceWeight}</Typography>
                      <Slider
                        value={formData.priceWeight}
                        onChange={handleSliderChange('priceWeight')}
                        min={0}
                        max={1}
                        step={0.1}
                        marks
                        valueLabelDisplay="auto"
                      />
                    </Box>
                    <Box sx={{ mb: 3 }}>
                      <Typography gutterBottom>Время: {formData.timeWeight}</Typography>
                      <Slider
                        value={formData.timeWeight}
                        onChange={handleSliderChange('timeWeight')}
                        min={0}
                        max={1}
                        step={0.1}
                        marks
                        valueLabelDisplay="auto"
                      />
                    </Box>
                  </Box>

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    size="large"
                    disabled={isLoading}
                  >
                    Рассчитать доставку
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Результаты */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Варианты доставки
                </Typography>

                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                {isLoading ? (
                  <LoadingSpinner message="Рассчитываем варианты доставки..." />
                ) : options.length > 0 ? (
                  <List>
                    {options.map((option: any, index: any) => (
                      <Box key={option.id}>
                        <ListItem alignItems="flex-start">
                          <ListItemAvatar>
                            <Avatar src={option.serviceLogo} />
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Box display="flex" alignItems="center" gap={1}>
                                {option.service}
                                {index === 0 && (
                                  <Chip label="Лучший выбор" color="success" size="small" />
                                )}
                              </Box>
                            }
                            secondary={
                              <Box>
                                <Typography variant="body2" color="text.primary">
                                  Стоимость: {option.cost} ₽ • Время: {option.deliveryTime}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Надежность: {Math.round(option.reliability * 100)}% • 
                                  Покрытие: {Math.round(option.coverage * 100)}%
                                </Typography>
                                <Typography variant="body2" color="primary">
                                  Оценка: {Math.round(option.score * 100)}/100
                                </Typography>
                              </Box>
                            }
                          />
                        </ListItem>
                        {index < options.length - 1 && <Divider variant="inset" component="li" />}
                      </Box>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="text.secondary" textAlign="center">
                    Введите параметры товара и нажмите "Рассчитать доставку"
                  </Typography>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DeliveryCalculator;
