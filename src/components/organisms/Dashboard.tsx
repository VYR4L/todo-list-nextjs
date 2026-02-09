'use client';

/**
 * ORGANISM: Dashboard
 * Progress visualization with KPIs and category breakdown
 * Includes animated progress indicators
 */

import {
  Card,
  CardContent,
  Grid,
  Typography,
  LinearProgress,
  CircularProgress,
  Box,
  Stack,
  Paper,
  Divider,
} from '@mui/material';
import { motion } from 'framer-motion';
import { ITaskStats, TCategory } from '@/types';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';

export interface DashboardProps {
  stats: ITaskStats;
}

const MotionBox = motion(Box);
const MotionCard = motion(Card);

const categoryLabels: Record<TCategory, string> = {
  work: 'Work',
  personal: 'Personal',
  shopping: 'Shopping',
  health: 'Health',
  other: 'Other',
};

const categoryColors: Record<TCategory, string> = {
  work: '#3b82f6',
  personal: '#8b5cf6',
  shopping: '#ec4899',
  health: '#10b981',
  other: '#f59e0b',
};

/**
 * Circular progress indicator with percentage
 */
function CircularProgressWithLabel({ value }: { value: number }) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        value={value}
        size={120}
        thickness={4}
        sx={{
          color: value === 100 ? 'success.main' : 'primary.main',
        }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="h4"
          component="div"
          color="text.primary"
          fontWeight="bold"
        >
          {Math.round(value)}%
        </Typography>
      </Box>
      {/* Screen reader only text */}
      <Box
        component="span"
        sx={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
        }}
      >
        Completion rate: {Math.round(value)} percent
      </Box>
    </Box>
  );
}

/**
 * Stats card component
 */
function StatsCard({
  title,
  value,
  icon,
  color,
  delay = 0,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  delay?: number;
}) {
  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              backgroundColor: `${color}20`,
              color: color,
              display: 'flex',
            }}
          >
            {icon}
          </Box>
          <Box>
            <Typography variant="h4" fontWeight="bold">
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </MotionCard>
  );
}

/**
 * Category progress bar
 */
function CategoryProgressBar({
  category,
  stats,
  delay = 0,
}: {
  category: TCategory;
  stats: ITaskStats['byCategory'][TCategory];
  delay?: number;
}) {
  const color = categoryColors[category];

  return (
    <MotionBox
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Stack spacing={1} sx={{ mb: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="body2" fontWeight="medium">
            {categoryLabels[category]}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {stats.completed} / {stats.total} ({Math.round(stats.completionRate)}%)
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={stats.completionRate}
          sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: `${color}20`,
            '& .MuiLinearProgress-bar': {
              backgroundColor: color,
              borderRadius: 4,
            },
          }}
          aria-label={`${categoryLabels[category]} progress: ${Math.round(stats.completionRate)} percent`}
        />
      </Stack>
    </MotionBox>
  );
}

export function Dashboard({ stats }: DashboardProps) {
  return (
    <Box role="region" aria-label="Task statistics dashboard">
      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Tasks"
            value={stats.total}
            icon={<AssignmentIcon />}
            color="#6366f1"
            delay={0}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Completed"
            value={stats.completed}
            icon={<CheckCircleIcon />}
            color="#10b981"
            delay={0.1}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Pending"
            value={stats.pending}
            icon={<PendingIcon />}
            color="#f59e0b"
            delay={0.2}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Completion Rate"
            value={Math.round(stats.completionRate)}
            icon={<TrendingUpIcon />}
            color="#8b5cf6"
            delay={0.3}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Overall Progress */}
        <Grid item xs={12} md={4}>
          <MotionCard
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="medium">
                Overall Progress
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  py: 3,
                }}
              >
                <CircularProgressWithLabel value={stats.completionRate} />
              </Box>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Completed
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {stats.completed}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Pending
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {stats.pending}
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </MotionCard>
        </Grid>

        {/* Category Breakdown */}
        <Grid item xs={12} md={8}>
          <MotionCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="medium">
                Progress by Category
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ pt: 1 }}>
                {(Object.keys(stats.byCategory) as TCategory[]).map((category, index) => {
                  const categoryStats = stats.byCategory[category];
                  // Only show categories with tasks
                  if (categoryStats.total === 0) return null;

                  return (
                    <CategoryProgressBar
                      key={category}
                      category={category}
                      stats={categoryStats}
                      delay={0.6 + index * 0.1}
                    />
                  );
                })}
                {stats.total === 0 && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ textAlign: 'center', py: 3 }}
                  >
                    No tasks yet. Start adding tasks to see progress!
                  </Typography>
                )}
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>
      </Grid>

      {/* Priority Breakdown */}
      {stats.total > 0 && (
        <Grid container spacing={3} sx={{ mt: 0 }}>
          <Grid item xs={12}>
            <MotionCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.8 }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="medium">
                  Tasks by Priority
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={4}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        borderColor: 'error.main',
                        borderWidth: 2,
                      }}
                    >
                      <Typography variant="h4" color="error.main" fontWeight="bold">
                        {stats.byPriority.high.total}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        High Priority
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {stats.byPriority.high.completed} completed
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        borderColor: 'warning.main',
                        borderWidth: 2,
                      }}
                    >
                      <Typography variant="h4" color="warning.main" fontWeight="bold">
                        {stats.byPriority.medium.total}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Medium Priority
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {stats.byPriority.medium.completed} completed
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        borderColor: 'info.main',
                        borderWidth: 2,
                      }}
                    >
                      <Typography variant="h4" color="info.main" fontWeight="bold">
                        {stats.byPriority.low.total}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Low Priority
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {stats.byPriority.low.completed} completed
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </CardContent>
            </MotionCard>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
