import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tooltip,
  Alert,
  LinearProgress,
  Divider,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  CloudUpload,
  Download,
  PlayArrow,
  CheckCircle,
  Error,
  Info,
  FileDownload,
  Settings,
  AutoAwesome,
  LocalShipping,
  Calculate,
  Visibility,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';

interface BulkProduct {
  id: string;
  name: string;
  weight: number;
  dimensions: string;
  fromCity: string;
  toCity: string;
  quantity: number;
  bestService: string;
  bestPrice: number;
  bestTime: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
}

const mockBulkProducts: BulkProduct[] = [
  {
    id: '1',
    name: 'Куртка зимняя',
    weight: 1.2,
    dimensions: '40x30x15',
    fromCity: 'Москва',
    toCity: 'Санкт-Петербург',
    quantity: 50,
    bestService: 'Яндекс.Доставка',
    bestPrice: 450,
    bestTime: '1-2 дня',
    status: 'completed',
  },
  {
    id: '2',
    name: 'Джинсы классические',
    weight: 0.8,
    dimensions: '35x25x8',
    fromCity: 'Москва',
    toCity: 'Екатеринбург',
    quantity: 75,
    bestService: 'СДЭК',
    bestPrice: 650,
    bestTime: '2-3 дня',
    status: 'completed',
  },
  {
    id: '3',
    name: 'Футболка хлопковая',
    weight: 0.3,
    dimensions: '25x20x5',
    fromCity: 'Москва',
    toCity: 'Новосибирск',
    quantity: 100,
    bestService: 'Boxberry',
    bestPrice: 300,
    bestTime: '1-3 дня',
    status: 'processing',
  },
];

const ExcelTemplateDialog = ({ open, onClose }: { open: boolean; onClose: () => void }) => (
  <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
    <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <FileDownload color="primary" />
      Шаблон Excel для массовых отправок
    </DialogTitle>
    <DialogContent>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Скачайте шаблон Excel и заполните его данными о товарах. Система автоматически рассчитает лучшие варианты доставки для каждого товара.
      </Typography>
      
      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="body2">
          <strong>Важно:</strong> Сохраните файл в формате .xlsx и не изменяйте названия столбцов
        </Typography>
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
            Обязательные поля:
          </Typography>
          <List dense>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Название товара" secondary="Полное название товара" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Вес (кг)" secondary="Вес в килограммах" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Габариты (см)" secondary="Длина x Ширина x Высота" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Город отправления" secondary="Город, откуда отправляется товар" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Город назначения" secondary="Город, куда доставляется товар" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Количество" secondary="Количество единиц товара" />
            </ListItem>
          </List>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ mb: 2, color: 'info.main' }}>
            Дополнительные поля:
          </Typography>
          <List dense>
            <ListItem>
              <ListItemIcon>
                <Info color="info" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Стоимость товара" secondary="Цена за единицу (для страховки)" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Info color="info" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Приоритет доставки" secondary="Цена/Время/Надежность" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Info color="info" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Особые требования" secondary="Хрупкость, температура и т.д." />
            </ListItem>
          </List>
        </Grid>
      </Grid>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Закрыть</Button>
      <Button
        variant="contained"
        startIcon={<Download />}
        onClick={() => {
          // Здесь будет логика скачивания шаблона
          onClose();
        }}
      >
        Скачать шаблон
      </Button>
    </DialogActions>
  </Dialog>
);

const BulkShipping: React.FC = () => {
  const [products, setProducts] = useState<BulkProduct[]>(mockBulkProducts);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTemplate, setShowTemplate] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setUploadedFile(acceptedFiles[0]);
        // Здесь будет логика обработки файла
      }
    },
  });

  const handleProcessFile = () => {
    if (!uploadedFile) return;
    
    setIsProcessing(true);
    // Имитация обработки файла
    setTimeout(() => {
      setIsProcessing(false);
      // Здесь будет логика обработки Excel файла
    }, 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'processing': return 'warning';
      case 'error': return 'error';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Обработано';
      case 'processing': return 'Обрабатывается';
      case 'error': return 'Ошибка';
      default: return 'В ожидании';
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
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Массовые отправки
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
              Загрузите Excel файл с товарами и автоматически получите лучшие варианты доставки для каждого товара
            </Typography>
          </Box>
        </motion.div>

        {/* Upload Section */}
        <motion.div variants={itemVariants}>
          <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
            <CardContent sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                Загрузите Excel файл с товарами
              </Typography>
              
              <Box
                {...getRootProps()}
                sx={{
                  border: '2px dashed rgba(255, 255, 255, 0.5)',
                  borderRadius: 3,
                  p: 4,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: 'rgba(255, 255, 255, 0.8)',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                  ...(isDragActive && {
                    borderColor: 'rgba(255, 255, 255, 0.9)',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  }),
                }}
              >
                <input {...getInputProps()} />
                <CloudUpload sx={{ fontSize: 64, mb: 2, opacity: 0.8 }} />
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {isDragActive ? 'Отпустите файл здесь' : 'Перетащите Excel файл сюда'}
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.8, mb: 2 }}>
                  или нажмите для выбора файла
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  Поддерживаются форматы .xlsx и .xls
                </Typography>
              </Box>

              {uploadedFile && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box sx={{ mt: 3, p: 2, bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2 }}>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Выбран файл: <strong>{uploadedFile.name}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Размер: {(uploadedFile.size / 1024).toFixed(1)} KB
                    </Typography>
                  </Box>
                </motion.div>
              )}

              <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  startIcon={<FileDownload />}
                  onClick={() => setShowTemplate(true)}
                  sx={{
                    color: 'white',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Скачать шаблон
                </Button>
                <Button
                  variant="contained"
                  startIcon={<Calculate />}
                  onClick={handleProcessFile}
                  disabled={!uploadedFile || isProcessing}
                  sx={{
                    bgcolor: 'white',
                    color: '#f093fb',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.9)',
                    },
                    '&:disabled': {
                      bgcolor: 'rgba(255, 255, 255, 0.3)',
                      color: 'rgba(255, 255, 255, 0.7)',
                    },
                  }}
                >
                  {isProcessing ? 'Обрабатывается...' : 'Обработать файл'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Processing Progress */}
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card sx={{ mb: 4 }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PlayArrow color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Обработка файла...</Typography>
                </Box>
                <LinearProgress sx={{ height: 8, borderRadius: 4 }} />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Анализируем товары и рассчитываем лучшие варианты доставки
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Results Table */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Результаты обработки
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility />}
                  >
                    Просмотр
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<LocalShipping />}
                  >
                    Отправить все
                  </Button>
                </Box>
              </Box>

              <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                      <TableCell sx={{ fontWeight: 600 }}>Товар</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Вес</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Габариты</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Маршрут</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Количество</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Лучший сервис</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Цена</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Время</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Статус</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id} sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {product.name}
                          </Typography>
                        </TableCell>
                        <TableCell>{product.weight} кг</TableCell>
                        <TableCell>{product.dimensions}</TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {product.fromCity} → {product.toCity}
                          </Typography>
                        </TableCell>
                        <TableCell>{product.quantity}</TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                            {product.bestService}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {product.bestPrice} ₽
                          </Typography>
                        </TableCell>
                        <TableCell>{product.bestTime}</TableCell>
                        <TableCell>
                          <Chip
                            label={getStatusText(product.status)}
                            color={getStatusColor(product.status) as any}
                            size="small"
                            sx={{ fontWeight: 600 }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Excel Template Dialog */}
        <ExcelTemplateDialog open={showTemplate} onClose={() => setShowTemplate(false)} />
      </motion.div>
    </Box>
  );
};

export default BulkShipping;
