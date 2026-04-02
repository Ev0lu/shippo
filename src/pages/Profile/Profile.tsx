import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Avatar,
  Divider,
  Slider,
  Switch,
  FormControlLabel,
} from '@mui/material';
import { motion } from 'framer-motion';
import { mockUserProfile, mockUserPreferences } from '@/shared/mocks';

export const Profile: React.FC = () => {
  const [profile, setProfile] = useState(mockUserProfile);
  const [preferences, setPreferences] = useState(mockUserPreferences);
  const [isEditing, setIsEditing] = useState(false);
  const [isPreferencesEditing, setIsPreferencesEditing] = useState(false);

  const handleProfileChange = (field: keyof typeof profile) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handlePreferencesChange = (field: keyof typeof preferences) => (_: Event, value: number | number[]) => {
    setPreferences(prev => ({ ...prev, [field]: value as number }));
  };

  const handleSaveProfile = () => {
    // В реальном приложении здесь был бы вызов API
    setIsEditing(false);
  };

  const handleSavePreferences = () => {
    // В реальном приложении здесь был бы вызов API
    setIsPreferencesEditing(false);
  };

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h4" gutterBottom>
          Профиль пользователя
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Управление личными данными и настройками
        </Typography>
      </motion.div>

      <Grid container spacing={4}>
        {/* Профиль */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={3} mb={3}>
                  <Avatar
                    sx={{ width: 80, height: 80, bgcolor: 'primary.main' }}
                  >
                    {profile.firstName[0]}
                  </Avatar>
                  <Box>
                    <Typography variant="h5" gutterBottom>
                      {profile.firstName} {profile.lastName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {profile.companyName}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Имя"
                      value={profile.firstName}
                      onChange={handleProfileChange('firstName')}
                      disabled={!isEditing}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Фамилия"
                      value={profile.lastName}
                      onChange={handleProfileChange('lastName')}
                      disabled={!isEditing}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Название компании"
                      value={profile.companyName}
                      onChange={handleProfileChange('companyName')}
                      disabled={!isEditing}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={profile.email}
                      onChange={handleProfileChange('email')}
                      disabled={!isEditing}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Телефон"
                      value={profile.phone}
                      onChange={handleProfileChange('phone')}
                      disabled={!isEditing}
                      margin="normal"
                    />
                  </Grid>
                </Grid>

                <Box display="flex" gap={2} mt={3}>
                  {isEditing ? (
                    <>
                      <Button variant="contained" onClick={handleSaveProfile}>
                        Сохранить
                      </Button>
                      <Button variant="outlined" onClick={() => setIsEditing(false)}>
                        Отмена
                      </Button>
                    </>
                  ) : (
                    <Button variant="contained" onClick={() => setIsEditing(true)}>
                      Редактировать
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Настройки приоритетов */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Настройки приоритетов доставки
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Настройте веса для различных параметров при выборе сервиса доставки
                </Typography>

                <Box sx={{ mb: 3 }}>
                  <Typography gutterBottom>Приоритет цены: {preferences.priceWeight}</Typography>
                  <Slider
                    value={preferences.priceWeight}
                    onChange={handlePreferencesChange('priceWeight')}
                    min={0}
                    max={1}
                    step={0.1}
                    marks
                    valueLabelDisplay="auto"
                    disabled={!isPreferencesEditing}
                  />
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography gutterBottom>Приоритет времени: {preferences.timeWeight}</Typography>
                  <Slider
                    value={preferences.timeWeight}
                    onChange={handlePreferencesChange('timeWeight')}
                    min={0}
                    max={1}
                    step={0.1}
                    marks
                    valueLabelDisplay="auto"
                    disabled={!isPreferencesEditing}
                  />
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography gutterBottom>Приоритет надежности: {preferences.reliabilityWeight}</Typography>
                  <Slider
                    value={preferences.reliabilityWeight}
                    onChange={handlePreferencesChange('reliabilityWeight')}
                    min={0}
                    max={1}
                    step={0.1}
                    marks
                    valueLabelDisplay="auto"
                    disabled={!isPreferencesEditing}
                  />
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography gutterBottom>Приоритет покрытия: {preferences.coverageWeight}</Typography>
                  <Slider
                    value={preferences.coverageWeight}
                    onChange={handlePreferencesChange('coverageWeight')}
                    min={0}
                    max={1}
                    step={0.1}
                    marks
                    valueLabelDisplay="auto"
                    disabled={!isPreferencesEditing}
                  />
                </Box>

                <Box display="flex" gap={2}>
                  {isPreferencesEditing ? (
                    <>
                      <Button variant="contained" onClick={handleSavePreferences}>
                        Сохранить
                      </Button>
                      <Button variant="outlined" onClick={() => setIsPreferencesEditing(false)}>
                        Отмена
                      </Button>
                    </>
                  ) : (
                    <Button variant="contained" onClick={() => setIsPreferencesEditing(true)}>
                      Редактировать
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Дополнительные настройки */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Дополнительные настройки
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label="Уведомления по email"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label="SMS уведомления"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={<Switch />}
                      label="Темная тема"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label="Автоматический расчет доставки"
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
