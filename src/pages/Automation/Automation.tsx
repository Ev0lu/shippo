import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Switch,
  FormControlLabel,
  Slider,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  AutoAwesome,
  Settings,
  Save,
  PlayArrow,
  Pause,
  Add,
  Delete,
  Edit,
  Visibility,
  TrendingUp,
  Speed,
  Security,
  LocalShipping,
  CheckCircle,
  Warning,
  Info,
  ExpandMore,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

interface AutomationRule {
  id: string;
  name: string;
  isActive: boolean;
  priority: 'high' | 'medium' | 'low';
  conditions: {
    weight: [number, number];
    distance: [number, number];
    value: [number, number];
    fragility: boolean;
    temperature: boolean;
  };
  preferences: {
    priceWeight: number;
    timeWeight: number;
    reliabilityWeight: number;
    preferredServices: string[];
    excludedServices: string[];
  };
  actions: {
    autoSelect: boolean;
    autoBook: boolean;
    notifications: boolean;
    reporting: boolean;
  };
}

const mockAutomationRules: AutomationRule[] = [
  {
    id: '1',
    name: 'Быстрая доставка для хрупких товаров',
    isActive: true,
    priority: 'high',
    conditions: {
      weight: [0, 5],
      distance: [0, 1000],
      value: [1000, 100000],
      fragility: true,
      temperature: false,
    },
    preferences: {
      priceWeight: 0.3,
      timeWeight: 0.7,
      reliabilityWeight: 0.9,
      preferredServices: ['Яндекс.Доставка', 'СДЭК'],
      excludedServices: ['Почта России'],
    },
    actions: {
      autoSelect: true,
      autoBook: false,
      notifications: true,
      reporting: true,
    },
  },
  {
    id: '2',
    name: 'Экономичная доставка для тяжелых товаров',
    isActive: true,
    priority: 'medium',
    conditions: {
      weight: [5, 50],
      distance: [0, 5000],
      value: [0, 10000],
      fragility: false,
      temperature: false,
    },
    preferences: {
      priceWeight: 0.8,
      timeWeight: 0.2,
      reliabilityWeight: 0.6,
      preferredServices: ['Boxberry', 'Почта России'],
      excludedServices: ['Pony Express'],
    },
    actions: {
      autoSelect: true,
      autoBook: false,
      notifications: false,
      reporting: true,
    },
  },
  {
    id: '3',
    name: 'Экспресс доставка для срочных заказов',
    isActive: false,
    priority: 'high',
    conditions: {
      weight: [0, 10],
      distance: [0, 2000],
      value: [5000, 100000],
      fragility: false,
      temperature: false,
    },
    preferences: {
      priceWeight: 0.2,
      timeWeight: 0.9,
      reliabilityWeight: 0.8,
      preferredServices: ['Яндекс.Доставка', 'Pony Express'],
      excludedServices: ['Почта России'],
    },
    actions: {
      autoSelect: true,
      autoBook: true,
      notifications: true,
      reporting: true,
    },
  },
];

const AutomationRuleCard = ({ 
  rule, 
  onToggle, 
  onEdit, 
  onDelete 
}: { 
  rule: AutomationRule; 
  onToggle: (id: string) => void;
  onEdit: (rule: AutomationRule) => void;
  onDelete: (id: string) => void;
}) => (
  <motion.div
    whileHover={{ y: -2, scale: 1.01 }}
    whileTap={{ scale: 0.99 }}
    transition={{ duration: 0.2 }}
  >
    <Card sx={{ 
      height: '100%',
      border: `2px solid ${rule.isActive ? 'success.main' : 'grey.300'}`,
      boxShadow: rule.isActive ? '0 8px 25px rgba(76, 175, 80, 0.2)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
    }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoAwesome color={rule.isActive ? 'success' : 'disabled'} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {rule.name}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip
              label={rule.priority === 'high' ? 'Высокий' : rule.priority === 'medium' ? 'Средний' : 'Низкий'}
              color={rule.priority === 'high' ? 'error' : rule.priority === 'medium' ? 'warning' : 'default'}
              size="small"
            />
            <Switch
              checked={rule.isActive}
              onChange={() => onToggle(rule.id)}
              color="success"
            />
          </Box>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            <strong>Условия:</strong> Вес {rule.conditions.weight[0]}-{rule.conditions.weight[1]} кг, 
            Расстояние {rule.conditions.distance[0]}-{rule.conditions.distance[1]} км
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>Приоритеты:</strong> Цена {Math.round(rule.preferences.priceWeight * 100)}%, 
            Время {Math.round(rule.preferences.timeWeight * 100)}%, 
            Надежность {Math.round(rule.preferences.reliabilityWeight * 100)}%
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          {rule.preferences.preferredServices.slice(0, 2).map((service) => (
            <Chip
              key={service}
              label={service}
              size="small"
              color="primary"
              variant="outlined"
            />
          ))}
          {rule.preferences.preferredServices.length > 2 && (
            <Chip
              label={`+${rule.preferences.preferredServices.length - 2}`}
              size="small"
              variant="outlined"
            />
          )}
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            size="small"
            startIcon={<Edit />}
            onClick={() => onEdit(rule)}
            variant="outlined"
          >
            Изменить
          </Button>
          <Button
            size="small"
            startIcon={<Visibility />}
            variant="outlined"
          >
            Просмотр
          </Button>
          <IconButton
            size="small"
            color="error"
            onClick={() => onDelete(rule.id)}
          >
            <Delete />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  </motion.div>
);

const CreateRuleDialog = ({ 
  open, 
  onClose, 
  onSave, 
  rule 
}: { 
  open: boolean; 
  onClose: () => void; 
  onSave: (rule: AutomationRule) => void;
  rule?: AutomationRule;
}) => {
  const [formData, setFormData] = useState<Partial<AutomationRule>>(
    rule || {
      name: '',
      priority: 'medium',
      conditions: {
        weight: [0, 10],
        distance: [0, 1000],
        value: [0, 10000],
        fragility: false,
        temperature: false,
      },
      preferences: {
        priceWeight: 0.5,
        timeWeight: 0.5,
        reliabilityWeight: 0.5,
        preferredServices: [],
        excludedServices: [],
      },
      actions: {
        autoSelect: true,
        autoBook: false,
        notifications: true,
        reporting: true,
      },
    }
  );

  const handleSave = () => {
    if (formData.name && formData.conditions && formData.preferences && formData.actions) {
      onSave({
        id: rule?.id || Date.now().toString(),
        name: formData.name,
        isActive: rule?.isActive ?? true,
        priority: formData.priority || 'medium',
        conditions: formData.conditions,
        preferences: formData.preferences,
        actions: formData.actions,
      } as AutomationRule);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {rule ? 'Изменить правило' : 'Создать новое правило'}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Название правила"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Приоритет</InputLabel>
              <Select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                label="Приоритет"
              >
                <MenuItem value="high">Высокий</MenuItem>
                <MenuItem value="medium">Средний</MenuItem>
                <MenuItem value="low">Низкий</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6" sx={{ mb: 2 }}>Условия применения</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" gutterBottom>Вес (кг)</Typography>
                <Slider
                  value={formData.conditions?.weight || [0, 10]}
                  onChange={(_, value) => setFormData({
                    ...formData,
                    conditions: { ...formData.conditions!, weight: value as [number, number] }
                  })}
                  valueLabelDisplay="auto"
                  min={0}
                  max={50}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" gutterBottom>Расстояние (км)</Typography>
                <Slider
                  value={formData.conditions?.distance || [0, 1000]}
                  onChange={(_, value) => setFormData({
                    ...formData,
                    conditions: { ...formData.conditions!, distance: value as [number, number] }
                  })}
                  valueLabelDisplay="auto"
                  min={0}
                  max={5000}
                />
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6" sx={{ mb: 2 }}>Приоритеты доставки</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Typography variant="body2" gutterBottom>Цена</Typography>
                <Slider
                  value={formData.preferences?.priceWeight || 0.5}
                  onChange={(_, value) => setFormData({
                    ...formData,
                    preferences: { ...formData.preferences!, priceWeight: value as number }
                  })}
                  valueLabelDisplay="auto"
                  min={0}
                  max={1}
                  step={0.1}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="body2" gutterBottom>Время</Typography>
                <Slider
                  value={formData.preferences?.timeWeight || 0.5}
                  onChange={(_, value) => setFormData({
                    ...formData,
                    preferences: { ...formData.preferences!, timeWeight: value as number }
                  })}
                  valueLabelDisplay="auto"
                  min={0}
                  max={1}
                  step={0.1}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="body2" gutterBottom>Надежность</Typography>
                <Slider
                  value={formData.preferences?.reliabilityWeight || 0.5}
                  onChange={(_, value) => setFormData({
                    ...formData,
                    preferences: { ...formData.preferences!, reliabilityWeight: value as number }
                  })}
                  valueLabelDisplay="auto"
                  min={0}
                  max={1}
                  step={0.1}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button onClick={handleSave} variant="contained">
          {rule ? 'Сохранить' : 'Создать'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const Automation: React.FC = () => {
  const [rules, setRules] = useState<AutomationRule[]>(mockAutomationRules);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingRule, setEditingRule] = useState<AutomationRule | null>(null);
  const [isAutomationActive, setIsAutomationActive] = useState(true);

  const handleToggleRule = (id: string) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, isActive: !rule.isActive } : rule
    ));
  };

  const handleEditRule = (rule: AutomationRule) => {
    setEditingRule(rule);
    setShowCreateDialog(true);
  };

  const handleDeleteRule = (id: string) => {
    setRules(rules.filter(rule => rule.id !== id));
  };

  const handleSaveRule = (rule: AutomationRule) => {
    if (editingRule) {
      setRules(rules.map(r => r.id === rule.id ? rule : r));
      setEditingRule(null);
    } else {
      setRules([...rules, rule]);
    }
  };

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
        {/* Header */}
        <motion.div variants={itemVariants}>
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Автоматизация доставки
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
              Настройте умные правила для автоматического выбора лучших вариантов доставки
            </Typography>
          </Box>
        </motion.div>

        {/* Automation Status */}
        <motion.div variants={itemVariants}>
          <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
            <CardContent sx={{ p: 4, textAlign: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 3 }}>
                <AutoAwesome sx={{ fontSize: 48 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    Автоматизация {isAutomationActive ? 'активна' : 'отключена'}
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.8 }}>
                    {isAutomationActive 
                      ? 'Система автоматически выбирает лучшие варианты доставки'
                      : 'Автоматический выбор отключен'
                    }
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Button
                  variant="contained"
                  startIcon={isAutomationActive ? <Pause /> : <PlayArrow />}
                  onClick={() => setIsAutomationActive(!isAutomationActive)}
                  sx={{
                    bgcolor: 'white',
                    color: '#4facfe',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.9)',
                    },
                  }}
                >
                  {isAutomationActive ? 'Остановить' : 'Запустить'}
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Settings />}
                  sx={{
                    color: 'white',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Настройки
                </Button>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Statistics */}
        <motion.div variants={itemVariants}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 3 }}>
                <TrendingUp color="primary" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  94%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Автоматизация процессов
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 3 }}>
                <Speed color="success" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                  3.2x
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Ускорение обработки
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 3 }}>
                <Security color="warning" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                  99.8%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Точность выбора
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 3 }}>
                <LocalShipping color="info" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'info.main' }}>
                  1,247
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Автоматических выборов
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </motion.div>

        {/* Rules Header */}
        <motion.div variants={itemVariants}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Правила автоматизации
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowCreateDialog(true)}
            >
              Создать правило
            </Button>
          </Box>
        </motion.div>

        {/* Rules Grid */}
        <motion.div variants={itemVariants}>
          <Grid container spacing={3}>
            {rules.map((rule) => (
              <Grid item xs={12} md={6} lg={4} key={rule.id}>
                <AutomationRuleCard
                  rule={rule}
                  onToggle={handleToggleRule}
                  onEdit={handleEditRule}
                  onDelete={handleDeleteRule}
                />
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Create/Edit Dialog */}
        <CreateRuleDialog
          open={showCreateDialog}
          onClose={() => {
            setShowCreateDialog(false);
            setEditingRule(null);
          }}
          onSave={handleSaveRule}
          rule={editingRule || undefined}
        />
      </motion.div>
    </Box>
  );
};

export default Automation;
