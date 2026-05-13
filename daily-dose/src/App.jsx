import React, { useState } from 'react';
import { Button, Card, CardContent, Typography, Chip, Switch, FormControlLabel } from '@mui/material';
import styles from './Dashboard.module.css'; // Import CSS Module

// Sample Data
const productsData = [
  { id: 1, name: "Wireless Headphones", price: "$99", available: true },
  { id: 2, name: "Smart Watch", price: "$199", available: false },
  { id: 3, name: "Mechanical Keyboard", price: "$150", available: true },
  { id: 4, name: "Gaming Mouse", price: "$60", available: false },
];

function App() {
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  // Logic: Filter the list based on state
  const filteredProducts = showOnlyAvailable 
    ? productsData.filter(p => p.available) 
    : productsData;

  return (
    <div className={styles.container}>
      <Typography variant="h4" gutterBottom>Product Dashboard</Typography>
      
      {/* Task: Filter Logic */}
      <FormControlLabel
        control={
          <Switch 
            checked={showOnlyAvailable} 
            onChange={(e) => setShowOnlyAvailable(e.target.checked)} 
          />
        }
        label="Show Available Only"
      />

      <div className={styles.grid}>
        {/* Task: Iteration using .map() */}
        {filteredProducts.map((product) => (
          <Card key={product.id} variant="outlined">
            <CardContent>
              <Typography variant="h6">{product.name}</Typography>
              <Typography color="textSecondary">{product.price}</Typography>
              
              {/* Task: Conditional Rendering */}
              {product.available ? (
                <Chip label="In Stock" color="success" size="small" />
              ) : (
                <Chip label="Out of Stock" color="error" size="small" />
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Task: Fragments (using <> or <React.Fragment>) */}
      {filteredProducts.length === 0 && <p>No products found.</p>}
    </div>
  );
}

export default App;
