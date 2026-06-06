/**
 * QuantumAI Analytics Engine
 * Core analysis module for processing uploaded datasets.
 * Provides statistical analysis, correlation computation, outlier detection,
 * data quality scoring, and AI-powered insight generation.
 */

/**
 * Main analysis function — takes parsed CSV data and returns comprehensive results
 * @param {Array<Object>} data - Parsed CSV rows (array of objects)
 * @param {Array<string>} headers - Column names
 * @returns {Object} Complete analysis results
 */
export function analyzeDataset(data, headers) {
  if (!data || data.length === 0 || !headers || headers.length === 0) {
    return null;
  }

  const numericColumns = [];
  const categoricalColumns = [];
  const columnTypes = {};

  // Detect column types
  headers.forEach(col => {
    const type = detectColumnType(data, col);
    columnTypes[col] = type;
    if (type === 'numeric') numericColumns.push(col);
    else categoricalColumns.push(col);
  });

  // Compute statistics for each column
  const statistics = {};
  headers.forEach(col => {
    if (columnTypes[col] === 'numeric') {
      statistics[col] = computeNumericStats(data, col);
    } else {
      statistics[col] = computeCategoricalStats(data, col);
    }
  });

  // Compute correlation matrix for numeric columns
  const correlationMatrix = computeCorrelationMatrix(data, numericColumns);

  // Detect outliers
  const outliers = {};
  numericColumns.forEach(col => {
    outliers[col] = detectOutliers(data, col);
  });

  // Compute data quality score
  const qualityScore = computeDataQuality(data, headers, statistics);

  // Generate AI-style insights
  const insights = generateInsights(data, headers, statistics, correlationMatrix, outliers, columnTypes);

  // Missing data analysis
  const missingData = analyzeMissingData(data, headers);

  // Distribution analysis
  const distributions = {};
  numericColumns.forEach(col => {
    distributions[col] = computeDistribution(data, col);
  });

  return {
    summary: {
      totalRows: data.length,
      totalColumns: headers.length,
      numericColumns: numericColumns.length,
      categoricalColumns: categoricalColumns.length,
      memoryEstimate: estimateMemory(data, headers),
      qualityScore,
    },
    columnTypes,
    statistics,
    correlationMatrix,
    outliers,
    insights,
    missingData,
    distributions,
    numericColumns,
    categoricalColumns,
  };
}

/**
 * Detect column type based on data values
 */
function detectColumnType(data, col) {
  let numericCount = 0;
  let totalValid = 0;

  for (let i = 0; i < Math.min(data.length, 100); i++) {
    const val = data[i][col];
    if (val === null || val === undefined || val === '') continue;
    totalValid++;
    if (!isNaN(Number(val)) && val.toString().trim() !== '') {
      numericCount++;
    }
  }

  if (totalValid === 0) return 'empty';
  return (numericCount / totalValid) > 0.8 ? 'numeric' : 'categorical';
}

/**
 * Compute comprehensive statistics for a numeric column
 */
function computeNumericStats(data, col) {
  const values = data
    .map(row => parseFloat(row[col]))
    .filter(v => !isNaN(v));

  if (values.length === 0) {
    return { count: 0, valid: 0, missing: data.length };
  }

  values.sort((a, b) => a - b);
  const n = values.length;
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / n;

  // Variance and std deviation
  const squaredDiffs = values.map(v => Math.pow(v - mean, 2));
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / (n - 1 || 1);
  const stdDev = Math.sqrt(variance);

  // Quartiles
  const q1 = percentile(values, 25);
  const median = percentile(values, 50);
  const q3 = percentile(values, 75);
  const iqr = q3 - q1;

  // Skewness (Fisher's)
  const skewness = n > 2
    ? (n / ((n - 1) * (n - 2))) * values.reduce((acc, v) => acc + Math.pow((v - mean) / stdDev, 3), 0)
    : 0;

  // Kurtosis (excess)
  const kurtosis = n > 3
    ? ((n * (n + 1)) / ((n - 1) * (n - 2) * (n - 3))) *
      values.reduce((acc, v) => acc + Math.pow((v - mean) / stdDev, 4), 0) -
      (3 * Math.pow(n - 1, 2)) / ((n - 2) * (n - 3))
    : 0;

  return {
    count: data.length,
    valid: n,
    missing: data.length - n,
    missingPct: ((data.length - n) / data.length * 100).toFixed(1),
    mean: round(mean),
    median: round(median),
    mode: round(computeMode(values)),
    stdDev: round(stdDev),
    variance: round(variance),
    min: round(values[0]),
    max: round(values[n - 1]),
    range: round(values[n - 1] - values[0]),
    q1: round(q1),
    q3: round(q3),
    iqr: round(iqr),
    skewness: round(skewness),
    kurtosis: round(kurtosis),
    sum: round(sum),
    type: 'numeric',
  };
}

/**
 * Compute statistics for a categorical column
 */
function computeCategoricalStats(data, col) {
  const valueCounts = {};
  let missing = 0;

  data.forEach(row => {
    const val = row[col];
    if (val === null || val === undefined || val === '') {
      missing++;
      return;
    }
    valueCounts[val] = (valueCounts[val] || 0) + 1;
  });

  const sorted = Object.entries(valueCounts).sort((a, b) => b[1] - a[1]);
  const uniqueValues = sorted.length;
  const topValues = sorted.slice(0, 10);

  return {
    count: data.length,
    valid: data.length - missing,
    missing,
    missingPct: ((missing / data.length) * 100).toFixed(1),
    unique: uniqueValues,
    topValues,
    mode: sorted.length > 0 ? sorted[0][0] : null,
    modeFrequency: sorted.length > 0 ? sorted[0][1] : 0,
    type: 'categorical',
  };
}

/**
 * Compute Pearson correlation matrix
 */
function computeCorrelationMatrix(data, numericColumns) {
  if (numericColumns.length < 2) return { columns: numericColumns, matrix: [] };

  const matrix = [];
  const columnValues = {};

  // Pre-extract numeric values for each column
  numericColumns.forEach(col => {
    columnValues[col] = data.map(row => parseFloat(row[col])).filter(v => !isNaN(v));
  });

  for (let i = 0; i < numericColumns.length; i++) {
    const row = [];
    for (let j = 0; j < numericColumns.length; j++) {
      if (i === j) {
        row.push(1.0);
      } else if (j < i) {
        row.push(matrix[j][i]); // Symmetric
      } else {
        row.push(round(pearsonCorrelation(
          columnValues[numericColumns[i]],
          columnValues[numericColumns[j]]
        )));
      }
    }
    matrix.push(row);
  }

  return { columns: numericColumns, matrix };
}

/**
 * Pearson correlation coefficient
 */
function pearsonCorrelation(x, y) {
  const n = Math.min(x.length, y.length);
  if (n < 2) return 0;

  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += x[i];
    sumY += y[i];
    sumXY += x[i] * y[i];
    sumX2 += x[i] * x[i];
    sumY2 += y[i] * y[i];
  }

  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));

  return denominator === 0 ? 0 : numerator / denominator;
}

/**
 * Detect outliers using IQR method
 */
function detectOutliers(data, col) {
  const values = data
    .map((row, idx) => ({ value: parseFloat(row[col]), index: idx }))
    .filter(v => !isNaN(v.value));

  if (values.length < 4) return { count: 0, indices: [], bounds: {} };

  const sorted = values.map(v => v.value).sort((a, b) => a - b);
  const q1 = percentile(sorted, 25);
  const q3 = percentile(sorted, 75);
  const iqr = q3 - q1;
  const lowerBound = q1 - 1.5 * iqr;
  const upperBound = q3 + 1.5 * iqr;

  const outlierIndices = values
    .filter(v => v.value < lowerBound || v.value > upperBound)
    .map(v => ({ index: v.index, value: round(v.value) }));

  return {
    count: outlierIndices.length,
    percentage: round((outlierIndices.length / values.length) * 100),
    indices: outlierIndices.slice(0, 50), // Cap at 50
    bounds: {
      lower: round(lowerBound),
      upper: round(upperBound),
      q1: round(q1),
      q3: round(q3),
      iqr: round(iqr),
    },
  };
}

/**
 * Compute data quality score (0-100)
 */
function computeDataQuality(data, headers, statistics) {
  let score = 100;
  const issues = [];

  // Completeness (40% weight) — penalize missing data
  let totalMissing = 0;
  headers.forEach(col => {
    totalMissing += statistics[col]?.missing || 0;
  });
  const missingRate = totalMissing / (data.length * headers.length);
  const completenessScore = Math.max(0, 40 * (1 - missingRate * 2));
  if (missingRate > 0.05) issues.push(`${(missingRate * 100).toFixed(1)}% missing values detected`);

  // Consistency (20% weight) — check for uniform types
  let typeConsistency = 20;
  headers.forEach(col => {
    const stats = statistics[col];
    if (stats?.type === 'numeric' && stats.valid < data.length * 0.9) {
      typeConsistency -= 2;
    }
  });
  typeConsistency = Math.max(0, typeConsistency);

  // Uniqueness (20% weight) — check for duplicate rows
  const uniqueRows = new Set(data.map(row => JSON.stringify(row))).size;
  const duplicationRate = 1 - uniqueRows / data.length;
  const uniquenessScore = Math.max(0, 20 * (1 - duplicationRate * 3));
  if (duplicationRate > 0.05) issues.push(`${(duplicationRate * 100).toFixed(1)}% duplicate rows found`);

  // Volume (10% weight) — adequate sample size
  const volumeScore = Math.min(10, data.length >= 100 ? 10 : (data.length / 100) * 10);

  // Variety (10% weight) — multiple column types
  const hasNumeric = headers.some(h => statistics[h]?.type === 'numeric');
  const hasCategorical = headers.some(h => statistics[h]?.type === 'categorical');
  const varietyScore = (hasNumeric && hasCategorical) ? 10 : hasNumeric || hasCategorical ? 7 : 3;

  score = Math.round(completenessScore + typeConsistency + uniquenessScore + volumeScore + varietyScore);

  return {
    score: Math.min(100, Math.max(0, score)),
    breakdown: {
      completeness: Math.round(completenessScore / 40 * 100),
      consistency: Math.round(typeConsistency / 20 * 100),
      uniqueness: Math.round(uniquenessScore / 20 * 100),
      volume: Math.round(volumeScore / 10 * 100),
      variety: Math.round(varietyScore / 10 * 100),
    },
    issues,
  };
}

/**
 * Analyze missing data patterns
 */
function analyzeMissingData(data, headers) {
  const columns = {};
  let totalMissing = 0;

  headers.forEach(col => {
    let missing = 0;
    data.forEach(row => {
      if (row[col] === null || row[col] === undefined || row[col] === '') {
        missing++;
      }
    });
    columns[col] = {
      missing,
      total: data.length,
      percentage: round((missing / data.length) * 100),
    };
    totalMissing += missing;
  });

  return {
    totalCells: data.length * headers.length,
    totalMissing,
    overallPercentage: round((totalMissing / (data.length * headers.length)) * 100),
    columns,
  };
}

/**
 * Compute histogram distribution data for a numeric column
 */
function computeDistribution(data, col, bins = 20) {
  const values = data
    .map(row => parseFloat(row[col]))
    .filter(v => !isNaN(v));

  if (values.length === 0) return { bins: [], labels: [] };

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const binWidth = range / bins;

  const histogram = new Array(bins).fill(0);
  const labels = [];

  for (let i = 0; i < bins; i++) {
    const binStart = min + i * binWidth;
    const binEnd = binStart + binWidth;
    labels.push(`${round(binStart)}-${round(binEnd)}`);
  }

  values.forEach(v => {
    let binIndex = Math.floor((v - min) / binWidth);
    if (binIndex >= bins) binIndex = bins - 1;
    histogram[binIndex]++;
  });

  return { bins: histogram, labels, binWidth: round(binWidth) };
}

/**
 * Generate AI-style natural language insights
 */
function generateInsights(data, headers, statistics, correlationMatrix, outliers, columnTypes) {
  const insights = [];

  // Dataset overview insight
  const numericCount = Object.values(columnTypes).filter(t => t === 'numeric').length;
  const catCount = Object.values(columnTypes).filter(t => t === 'categorical').length;
  insights.push({
    type: 'info',
    icon: '📊',
    title: 'Dataset Overview',
    text: `Your dataset contains ${data.length.toLocaleString()} records across ${headers.length} features (${numericCount} numeric, ${catCount} categorical).`,
    confidence: 100,
  });

  // High correlation insights
  if (correlationMatrix.matrix.length > 0) {
    const cols = correlationMatrix.columns;
    for (let i = 0; i < cols.length; i++) {
      for (let j = i + 1; j < cols.length; j++) {
        const corr = correlationMatrix.matrix[i][j];
        if (Math.abs(corr) > 0.7) {
          const direction = corr > 0 ? 'positive' : 'negative';
          insights.push({
            type: corr > 0 ? 'success' : 'warning',
            icon: '🔗',
            title: 'Strong Correlation Detected',
            text: `"${cols[i]}" and "${cols[j]}" show a strong ${direction} correlation (r=${corr.toFixed(3)}). ${corr > 0 ? 'They tend to increase together.' : 'As one increases, the other decreases.'}`,
            confidence: Math.round(Math.abs(corr) * 100),
          });
        }
      }
    }
  }

  // Outlier insights
  Object.entries(outliers).forEach(([col, data]) => {
    if (data.count > 0) {
      insights.push({
        type: data.percentage > 5 ? 'danger' : 'warning',
        icon: '⚠️',
        title: `Outliers in "${col}"`,
        text: `Detected ${data.count} outlier(s) (${data.percentage}%) in "${col}". Values outside [${data.bounds.lower}, ${data.bounds.upper}] are flagged. Consider investigating these data points.`,
        confidence: 92,
      });
    }
  });

  // Skewness insights
  Object.entries(statistics).forEach(([col, stats]) => {
    if (stats.type !== 'numeric') return;
    if (Math.abs(stats.skewness) > 1) {
      const direction = stats.skewness > 0 ? 'right-skewed (positive)' : 'left-skewed (negative)';
      insights.push({
        type: 'info',
        icon: '📈',
        title: `Skewed Distribution: "${col}"`,
        text: `"${col}" shows a ${direction} distribution (skewness: ${stats.skewness}). ${stats.skewness > 0 ? 'Most values cluster on the lower end with a tail extending right.' : 'Most values cluster on the higher end with a tail extending left.'} Consider log transformation.`,
        confidence: 85,
      });
    }
  });

  // Missing data insights
  Object.entries(statistics).forEach(([col, stats]) => {
    if (stats.missing > 0 && stats.missing / stats.count > 0.1) {
      insights.push({
        type: 'danger',
        icon: '🕳️',
        title: `Significant Missing Data: "${col}"`,
        text: `"${col}" has ${stats.missingPct}% missing values (${stats.missing} of ${stats.count}). This could impact analysis accuracy. Consider imputation or removal.`,
        confidence: 95,
      });
    }
  });

  // High cardinality insights
  Object.entries(statistics).forEach(([col, stats]) => {
    if (stats.type === 'categorical' && stats.unique > 50) {
      insights.push({
        type: 'info',
        icon: '🏷️',
        title: `High Cardinality: "${col}"`,
        text: `"${col}" has ${stats.unique} unique values. High cardinality may indicate this is an ID column or needs encoding for ML tasks.`,
        confidence: 78,
      });
    }
  });

  // Data quality insight
  insights.push({
    type: 'success',
    icon: '✅',
    title: 'Analysis Complete',
    text: `Full statistical analysis completed successfully. ${insights.length} insights generated across ${headers.length} features.`,
    confidence: 100,
  });

  return insights;
}

// ---- Utility Functions ----

function percentile(sortedArr, p) {
  const index = (p / 100) * (sortedArr.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return sortedArr[lower];
  return sortedArr[lower] + (sortedArr[upper] - sortedArr[lower]) * (index - lower);
}

function computeMode(values) {
  const freq = {};
  let maxFreq = 0;
  let mode = values[0];
  values.forEach(v => {
    freq[v] = (freq[v] || 0) + 1;
    if (freq[v] > maxFreq) {
      maxFreq = freq[v];
      mode = v;
    }
  });
  return mode;
}

function round(num, decimals = 4) {
  if (typeof num !== 'number' || isNaN(num)) return 0;
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

function estimateMemory(data, headers) {
  const bytes = JSON.stringify(data).length;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}
