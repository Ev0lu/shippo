import React from 'react'
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Typography,
  Grid,
  Divider,
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import { motion } from 'framer-motion'
import { DeliveryFormData } from '../../types/delivery'

interface DeliveryFormProps {
  onSubmit: (data: DeliveryFormData) => void
}

const cities = [
  'Москва',
  'Санкт-Петербург',
  'Екатеринбург',
  'Новосибирск',
  'Казань',
  'Нижний Новгород',
  'Челябинск',
  'Самара',
  'Ростов-на-Дону',
  'Уфа',
]

const DeliveryForm: React.FC<DeliveryFormProps> = ({ onSubmit }) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<DeliveryFormData>({
    defaultValues: {
      weight: 1000,
      length: 20,
      width: 15,
      height: 10,
      fromCity: 'Москва',
      toCity: 'Санкт-Петербург',
      priceWeight: 0.9,
      timeWeight: 0.7,
    },
    mode: 'onChange',
  })

  const priceWeight = watch('priceWeight')
  const timeWeight = watch('timeWeight')

  const handleFormSubmit = (data: DeliveryFormData) => {
    onSubmit(data)
  }

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
      {/* Размеры и вес */}
      <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
        Размеры и вес
      </Typography>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6}>
          <Controller
            name="weight"
            control={control}
            rules={{ required: 'Обязательное поле', min: { value: 1, message: 'Минимум 1г' } }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Вес (г)"
                type="number"
                fullWidth
                error={!!errors.weight}
                helperText={errors.weight?.message}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </Grid>
        <Grid item xs={6}>
          <Controller
            name="length"
            control={control}
            rules={{ required: 'Обязательное поле', min: { value: 1, message: 'Минимум 1см' } }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Длина (см)"
                type="number"
                fullWidth
                error={!!errors.length}
                helperText={errors.length?.message}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </Grid>
        <Grid item xs={6}>
          <Controller
            name="width"
            control={control}
            rules={{ required: 'Обязательное поле', min: { value: 1, message: 'Минимум 1см' } }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Ширина (см)"
                type="number"
                fullWidth
                error={!!errors.width}
                helperText={errors.width?.message}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </Grid>
        <Grid item xs={6}>
          <Controller
            name="height"
            control={control}
            rules={{ required: 'Обязательное поле', min: { value: 1, message: 'Минимум 1см' } }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Высота (см)"
                type="number"
                fullWidth
                error={!!errors.height}
                helperText={errors.height?.message}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* Адреса */}
      <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
        Адреса доставки
      </Typography>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Controller
            name="fromCity"
            control={control}
            rules={{ required: 'Обязательное поле' }}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.fromCity}>
                <InputLabel>Город отправления</InputLabel>
                <Select {...field} label="Город отправления">
                  {cities.map((city) => (
                    <MenuItem key={city} value={city}>
                      {city}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <Controller
            name="toCity"
            control={control}
            rules={{ required: 'Обязательное поле' }}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.toCity}>
                <InputLabel>Город назначения</InputLabel>
                <Select {...field} label="Город назначения">
                  {cities.map((city) => (
                    <MenuItem key={city} value={city}>
                      {city}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* Приоритеты */}
      <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
        Приоритеты выбора
      </Typography>
      
      <Box sx={{ mb: 3 }}>
        <Typography gutterBottom>
          Приоритет цены: {Math.round(priceWeight * 100)}%
        </Typography>
        <Controller
          name="priceWeight"
          control={control}
          render={({ field }) => (
            <Slider
              {...field}
              min={0}
              max={1}
              step={0.1}
              marks={[
                { value: 0, label: '0%' },
                { value: 0.5, label: '50%' },
                { value: 1, label: '100%' },
              ]}
              valueLabelDisplay="auto"
              onChange={(_, value) => field.onChange(value)}
            />
          )}
        />
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography gutterBottom>
          Приоритет скорости: {Math.round(timeWeight * 100)}%
        </Typography>
        <Controller
          name="timeWeight"
          control={control}
          render={({ field }) => (
            <Slider
              {...field}
              min={0}
              max={1}
              step={0.1}
              marks={[
                { value: 0, label: '0%' },
                { value: 0.5, label: '50%' },
                { value: 1, label: '100%' },
              ]}
              valueLabelDisplay="auto"
              onChange={(_, value) => field.onChange(value)}
            />
          )}
        />
      </Box>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={!isValid}
          sx={{ mt: 2 }}
        >
          Рассчитать доставку
        </Button>
      </motion.div>
    </Box>
  )
}

export default DeliveryForm
