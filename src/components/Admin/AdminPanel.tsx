import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import { useAuth } from '../../context/AuthContext';
import { Plus, Hotel, Bed, Edit, Trash2, Save, X } from 'lucide-react';

const HOTELS_QUERY = gql`
  query Hotels {
    hotels {
      id
      name
      description
      address
      city
      country
      imageUrl
      rating
      rooms {
        id
        name
        type
        price
        capacity
      }
    }
  }
`;

const CREATE_HOTEL_MUTATION = gql`
  mutation CreateHotel(
    $name: String!
    $description: String!
    $address: String!
    $city: String!
    $country: String!
    $imageUrl: String
  ) {
    createHotel(
      name: $name
      description: $description
      address: $address
      city: $city
      country: $country
      imageUrl: $imageUrl
    ) {
      id
      name
    }
  }
`;

const CREATE_ROOM_MUTATION = gql`
  mutation CreateRoom(
    $hotelId: ID!
    $name: String!
    $description: String!
    $type: String!
    $price: Float!
    $capacity: Int!
    $imageUrl: String
    $amenities: [String!]!
  ) {
    createRoom(
      hotelId: $hotelId
      name: $name
      description: $description
      type: $type
      price: $price
      capacity: $capacity
      imageUrl: $imageUrl
      amenities: $amenities
    ) {
      id
      name
    }
  }
`;

export function AdminPanel() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'hotels' | 'rooms'>('hotels');
  const [showHotelForm, setShowHotelForm] = useState(false);
  const [showRoomForm, setShowRoomForm] = useState(false);

  const { data, loading, refetch } = useQuery(HOTELS_QUERY);
  const [createHotel] = useMutation(CREATE_HOTEL_MUTATION);
  const [createRoom] = useMutation(CREATE_ROOM_MUTATION);

  const [hotelForm, setHotelForm] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    country: '',
    imageUrl: ''
  });

  const [roomForm, setRoomForm] = useState({
    hotelId: '',
    name: '',
    description: '',
    type: '',
    price: '',
    capacity: '',
    imageUrl: '',
    amenities: ''
  });

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  const handleHotelSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createHotel({
        variables: {
          ...hotelForm,
          imageUrl: hotelForm.imageUrl || null
        }
      });
      setHotelForm({
        name: '',
        description: '',
        address: '',
        city: '',
        country: '',
        imageUrl: ''
      });
      setShowHotelForm(false);
      refetch();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error creating hotel';
      alert(errorMessage);
    }
  };

  const handleRoomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createRoom({
        variables: {
          ...roomForm,
          price: parseFloat(roomForm.price),
          capacity: parseInt(roomForm.capacity),
          amenities: roomForm.amenities.split(',').map(a => a.trim()).filter(a => a),
          imageUrl: roomForm.imageUrl || null
        }
      });
      setRoomForm({
        hotelId: '',
        name: '',
        description: '',
        type: '',
        price: '',
        capacity: '',
        imageUrl: '',
        amenities: ''
      });
      setShowRoomForm(false);
      refetch();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error creating room';
      alert(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-purple-100 mt-2">Manage hotels and rooms</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('hotels')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'hotels'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Hotel className="h-5 w-5 inline mr-2" />
                Hotels
              </button>
              <button
                onClick={() => setActiveTab('rooms')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'rooms'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Bed className="h-5 w-5 inline mr-2" />
                Rooms
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'hotels' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Hotels Management</h2>
                  <button
                    onClick={() => setShowHotelForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Hotel</span>
                  </button>
                </div>

                {showHotelForm && (
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">Add New Hotel</h3>
                      <button
                        onClick={() => setShowHotelForm(false)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <form onSubmit={handleHotelSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Hotel Name"
                        value={hotelForm.name}
                        onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="text"
                        placeholder="City"
                        value={hotelForm.city}
                        onChange={(e) => setHotelForm({ ...hotelForm, city: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Address"
                        value={hotelForm.address}
                        onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Country"
                        value={hotelForm.country}
                        onChange={(e) => setHotelForm({ ...hotelForm, country: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="url"
                        placeholder="Image URL (optional)"
                        value={hotelForm.imageUrl}
                        onChange={(e) => setHotelForm({ ...hotelForm, imageUrl: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
                      />
                      <textarea
                        placeholder="Description"
                        value={hotelForm.description}
                        onChange={(e) => setHotelForm({ ...hotelForm, description: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2 h-24"
                        required
                      />
                      <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 md:col-span-2"
                      >
                        <Save className="h-4 w-4" />
                        <span>Save Hotel</span>
                      </button>
                    </form>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data?.hotels?.map((hotel: { id: string; name: string; imageUrl: string; city: string; country: string; description: string; rooms: { id: string; name: string }[] }) => (
                    <div key={hotel.id} className="bg-white border border-gray-200 rounded-lg p-4">
                      <img
                        src={hotel.imageUrl || 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400'}
                        alt={hotel.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h3 className="font-semibold text-gray-900 mb-1">{hotel.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{hotel.city}, {hotel.country}</p>
                      <p className="text-sm text-gray-500 mb-3 line-clamp-2">{hotel.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-blue-600">{hotel.rooms?.length || 0} rooms</span>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-800">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'rooms' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Rooms Management</h2>
                  <button
                    onClick={() => setShowRoomForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Room</span>
                  </button>
                </div>

                {showRoomForm && (
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">Add New Room</h3>
                      <button
                        onClick={() => setShowRoomForm(false)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <form onSubmit={handleRoomSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <select
                        value={roomForm.hotelId}
                        onChange={(e) => setRoomForm({ ...roomForm, hotelId: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select Hotel</option>
                        {data?.hotels?.map((hotel: { id: string; name: string }) => (
                          <option key={hotel.id} value={hotel.id}>{hotel.name}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Room Name"
                        value={roomForm.name}
                        onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <select
                        value={roomForm.type}
                        onChange={(e) => setRoomForm({ ...roomForm, type: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select Type</option>
                        <option value="standard">Standard</option>
                        <option value="deluxe">Deluxe</option>
                        <option value="suite">Suite</option>
                        <option value="presidential">Presidential</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Price per night"
                        value={roomForm.price}
                        onChange={(e) => setRoomForm({ ...roomForm, price: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="number"
                        placeholder="Capacity"
                        value={roomForm.capacity}
                        onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="url"
                        placeholder="Image URL (optional)"
                        value={roomForm.imageUrl}
                        onChange={(e) => setRoomForm({ ...roomForm, imageUrl: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Amenities (comma separated)"
                        value={roomForm.amenities}
                        onChange={(e) => setRoomForm({ ...roomForm, amenities: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
                      />
                      <textarea
                        placeholder="Description"
                        value={roomForm.description}
                        onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2 h-24"
                        required
                      />
                      <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 md:col-span-2"
                      >
                        <Save className="h-4 w-4" />
                        <span>Save Room</span>
                      </button>
                    </form>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data?.hotels?.flatMap(
                    (
                      hotel: {
                        id: string;
                        name: string;
                        imageUrl: string;
                        city: string;
                        country: string;
                        description: string;
                        rooms: {
                          id: string;
                          name: string;
                          imageUrl?: string;
                          type?: string;
                          price?: number;
                        }[];
                      }
                    ) =>
                      (hotel.rooms || []).map(
                        (
                          room: {
                            id: string;
                            name: string;
                            imageUrl?: string;
                            type?: string;
                            price?: number;
                          }
                        ) => (
                          <div key={room.id} className="bg-white border border-gray-200 rounded-lg p-4">
                            <img
                              src={
                                room.imageUrl ||
                                "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400"
                              }
                              alt={room.name}
                              className="w-full h-32 object-cover rounded-lg mb-3"
                            />
                            <h3 className="font-semibold text-gray-900 mb-1">{room.name}</h3>
                            <p className="text-sm text-gray-600 mb-1">{hotel.name}</p>
                            <p className="text-sm text-blue-600 mb-2 capitalize">{room.type || "Unknown"}</p>
                            <div className="flex justify-between items-center">
                              <span className="text-lg font-bold text-green-600">
                                IDR {room.price !== undefined ? room.price.toLocaleString() : "N/A"}
                              </span>
                              <div className="flex space-x-2">
                                <button className="text-blue-600 hover:text-blue-800">
                                  <Edit className="h-4 w-4" />
                                </button>
                                <button className="text-red-600 hover:text-red-800">
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )
                      )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}