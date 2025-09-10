import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

const Feed = () => {
  const [items, setItems] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);  // For pagination (page number)
  const [hasMoreItems, setHasMoreItems] = useState(true);  // Check if there are more items to load

  const ITEMS_PER_PAGE = 20;  // Number of items to fetch per request (increase for faster pagination)

  // Fetch items from the API
  useEffect(() => {
    fetchItems();
  }, [searchQuery, page]);

  const fetchItems = async () => {
    if (loading) return;  // Prevent making a request if one is already in progress

    setLoading(true);
    try {
      const url = searchQuery === ""
        ? `${process.env.EXPO_PUBLIC_API_URL}/api/items?page=${page}&limit=${ITEMS_PER_PAGE}`
        : `${process.env.EXPO_PUBLIC_API_URL}/api/items/search?q=${searchQuery}&page=${page}&limit=${ITEMS_PER_PAGE}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data && data.length > 0) {
        setItems((prevItems) => [...prevItems, ...data]);  // Append new items
        setHasMoreItems(data.length === ITEMS_PER_PAGE);  // Check if there are more items to load
      } else {
        setHasMoreItems(false);  // If no more items, stop loading
      }
    } catch (error) {
      console.error('Error fetching items', error);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search query change
 

  // Handle search input change
  const handleSearchChange = (text: string) => {
     setSearchQuery(text);
      setPage(1);  // Reset to first page when the search query changes
      setItems([]);  // Clear existing items when starting a new search
  };

  // Load more items when reaching the bottom of the list
  const loadMoreItems = () => {
    if (!loading && hasMoreItems) {
      setPage(prevPage => prevPage + 1);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={searchQuery}
        onChangeText={handleSearchChange}
        placeholder="Search items"
        style={styles.searchBar}
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item  }) => (
          <View style={styles.itemCard} key={item.id}>
            <Text style={styles.itemDescription}>{item.description}</Text>
          </View>
        )}
        style={{
          height : "85%"
        }}
        onEndReached={loadMoreItems}
        onEndReachedThreshold={0.1}  // Trigger load more when 90% of the list is visible
        ListFooterComponent={
          loading ? <ActivityIndicator size="small" color="#0000ff" style={styles.loadingMore} /> : null
        }
      />

      {/* Show a loading spinner if more items are being loaded */}
      {loading && page > 1 && (
        <ActivityIndicator size="small" color="#0000ff" style={styles.loadingMore} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    paddingTop : 50,
    backgroundColor: '#f5f5f5',
    height : "101%"
  },
  searchBar: {
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  itemCard: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3, // Reduced height for a more balanced look
  },
  itemDescription: {
    fontSize: 16,
    color: '#333',
    lineHeight: 20,
  },
  loadingMore: {
    marginTop: 10,
  },
});

export default Feed;
