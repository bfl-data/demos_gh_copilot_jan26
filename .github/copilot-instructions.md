# GitHub Copilot Instructions for Data Analysis & Visualization

These instructions guide code generation for Python scripts using NumPy, Pandas, and Matplotlib for data analysis and visualization.

## Code Organization & Structure

### Git Workflow
- Always create a new branch before adding changes using the pattern `feature/<short-description>` (kebab-case). Example: `feature/add-data-cleaning-pipeline`
- Commit your work on that branch once changes are ready

### File Layout
- Organize scripts into logical sections: imports, configuration, data loading, processing, analysis, and visualization
- Separate concerns into functions for reusability and testability
- Use descriptive module-level docstrings explaining the script's purpose

### Import Organization
```python
# 1. Standard library imports
import os
import sys
from pathlib import Path

# 2. Third-party imports
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from matplotlib import cm, ticker

# 3. Local imports
from utils import helpers, validators
```

## Code Quality & Best Practices

### Documentation
- Include module-level docstrings describing purpose, inputs, and outputs
- Use type hints for function parameters and return values
- Provide clear docstrings for all functions using NumPy/Google style
- Add inline comments for complex data transformations

### Function Design
- Keep functions focused with single responsibility principle
- Extract reusable logic into helper functions
- Use meaningful variable names that reflect data content (e.g., `df_sales`, `revenue_array`)
- Limit function length to maintain readability

### Error Handling
- Validate data shape, dtype, and content before operations
- Use try-except blocks for I/O operations and data parsing
- Provide informative error messages mentioning expected vs. actual data format
- Implement graceful degradation for visualization edge cases

## NumPy Best Practices

### Array Operations
- Prefer vectorized operations over loops for performance
- Use `np.where()` for conditional operations instead of loops
- Leverage broadcasting for efficient multi-dimensional operations
- Use meaningful axis parameters: `axis=0` (rows), `axis=1` (columns)

### Code Example
```python
def normalize_array(arr: np.ndarray) -> np.ndarray:
    """Normalize array to [0, 1] range using min-max scaling."""
    return (arr - np.min(arr)) / (np.max(arr) - np.min(arr))
```

## Pandas Best Practices

### DataFrame Operations
- Use method chaining for readable data transformations
- Prefer `.loc[]` and `.iloc[]` for explicit indexing
- Avoid using `inplace=True`; return new DataFrames instead
- Use `.query()` for complex filtering conditions
- Leverage `.groupby()` for aggregations instead of loops

### Data Validation
- Check for missing values with `.isnull().sum()`
- Validate data types with `.dtypes` and `.astype()` for consistency
- Use `.describe()` and `.info()` for exploratory analysis
- Handle outliers before analysis using appropriate methods

### Code Example
```python
def clean_data(df: pd.DataFrame) -> pd.DataFrame:
    """
    Clean and prepare data for analysis.
    
    Args:
        df: Input DataFrame
        
    Returns:
        Cleaned DataFrame with missing values handled and data types corrected
    """
    return (df
        .dropna(subset=['key_column'])
        .astype({'date_col': 'datetime64[ns]'})
        .assign(normalized_value=lambda x: (x['value'] - x['value'].mean()) / x['value'].std())
    )
```

## Matplotlib Best Practices

### Figure & Axes Management
- Use `fig, ax = plt.subplots()` for explicit figure/axes control
- Set figure size appropriate to data: `figsize=(12, 6)` for wide data, `figsize=(8, 10)` for tall
- Use `tight_layout()` or `constrained_layout=True` to prevent label overlap
- Close figures with `plt.close()` to free memory in loops

### Visualization Guidelines
- Always include clear titles, axis labels, and units: `ax.set_title('Revenue over Time (USD)')`
- Use appropriate plot types: line for trends, scatter for relationships, bar for comparisons, histograms for distributions
- Set reasonable axis limits: `ax.set_xlim()`, `ax.set_ylim()`
- Use consistent, colorblind-friendly colormaps: 'viridis', 'cividis', 'tab10'
- Add legends when multiple series are plotted: `ax.legend(loc='best')`
- Use grid for readability: `ax.grid(True, alpha=0.3)`

### Styling
- Use meaningful colors aligned with data meaning (e.g., red for decline, green for growth)
- Format tick labels for clarity: dates with `DateFormatter`, numbers with thousands separator
- Set DPI for exports: `fig.savefig(path, dpi=300, bbox_inches='tight')`
- Use descriptive file names for outputs: `revenue_trend_2024_Q1.png`

### Code Example
```python
def plot_distribution(data: np.ndarray, title: str = 'Distribution') -> None:
    """
    Create histogram with statistics overlay.
    
    Args:
        data: 1D NumPy array
        title: Plot title
    """
    fig, ax = plt.subplots(figsize=(10, 6))
    
    ax.hist(data, bins=30, alpha=0.7, color='steelblue', edgecolor='black')
    ax.axvline(np.mean(data), color='red', linestyle='--', linewidth=2, label=f'Mean: {np.mean(data):.2f}')
    ax.axvline(np.median(data), color='green', linestyle='--', linewidth=2, label=f'Median: {np.median(data):.2f}')
    
    ax.set_title(title, fontsize=14, fontweight='bold')
    ax.set_xlabel('Value', fontsize=12)
    ax.set_ylabel('Frequency', fontsize=12)
    ax.legend()
    ax.grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.show()
```

## Data Analysis Workflow

### Step 1: Data Loading & Exploration
- Load data using `pd.read_csv()`, `pd.read_excel()`, or appropriate format
- Inspect data structure: `df.shape`, `df.dtypes`, `df.head()`, `df.info()`
- Identify missing values, duplicates, and outliers

### Step 2: Data Cleaning
- Handle missing values: drop, fill, or interpolate based on context
- Remove duplicates with `.drop_duplicates()`
- Correct data types and formats
- Handle outliers appropriately

### Step 3: Data Transformation
- Create derived features using `.assign()` or `.apply()`
- Normalize/scale features for analysis or modeling
- Aggregate data at appropriate levels

### Step 4: Analysis & Visualization
- Compute descriptive statistics with `.describe()`, `.corr()`, `.groupby()`
- Create visualizations for key insights
- Validate findings with multiple perspectives

## Performance Optimization

- Use vectorized operations (NumPy/Pandas) instead of loops
- Avoid creating copies unnecessarily; use views when possible
- Use `pd.eval()` for complex expressions on large DataFrames
- Consider chunking for very large datasets
- Profile code with `%timeit` for optimization opportunities

## Testing & Validation

- Include assertions for expected data shapes: `assert df.shape[0] > 0`
- Validate transformations with `.equals()` for DataFrames
- Create unit tests for complex analysis functions
- Use `pd.testing.assert_frame_equal()` for DataFrame comparison

## Configuration & Reproducibility

- Store paths, constants, and parameters in configuration sections at script top
- Use random seeds for reproducibility: `np.random.seed(42)`, `pd.np.random.seed(42)`
- Document data sources, assumptions, and methodology
- Version control outputs and intermediate results

## Common Patterns

### Exploratory Data Analysis (EDA)
```python
def eda_summary(df: pd.DataFrame) -> None:
    """Generate EDA summary."""
    print(f"Shape: {df.shape}")
    print(f"\nData Types:\n{df.dtypes}")
    print(f"\nMissing Values:\n{df.isnull().sum()}")
    print(f"\nBasic Statistics:\n{df.describe()}")
    print(f"\nCorrelation:\n{df.corr()}")
```

### Multi-Plot Visualization
```python
def create_analysis_dashboard(df: pd.DataFrame) -> None:
    """Create multi-subplot analysis dashboard."""
    fig, axes = plt.subplots(2, 2, figsize=(14, 10), constrained_layout=True)
    
    # Plot 1
    axes[0, 0].plot(df['date'], df['value'])
    axes[0, 0].set_title('Time Series')
    
    # Plot 2
    axes[0, 1].scatter(df['x'], df['y'])
    axes[0, 1].set_title('Relationship')
    
    # Repeat for other subplots
    
    plt.savefig('dashboard.png', dpi=300, bbox_inches='tight')
    plt.show()
```

## Resources & References

- NumPy Documentation: https://numpy.org/doc/
- Pandas Documentation: https://pandas.pydata.org/docs/
- Matplotlib Documentation: https://matplotlib.org/stable/contents.html
- PEP 8 Style Guide: https://www.python.org/dev/peps/pep-0008/
- Type Hints: https://docs.python.org/3/library/typing.html
