import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SRI_LANKA_TOWNS,
  SERVICE_CATEGORIES,
  INITIAL_PROVIDERS,
  INITIAL_VEHICLES,
  INITIAL_APPOINTMENTS,
  DEMO_USERS
} from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Initialize state from LocalStorage or Fallback Mock Data
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('autolink_user');
    return saved ? JSON.parse(saved) : DEMO_USERS.customer;
  });

  const [providers, setProviders] = useState(() => {
    const saved = localStorage.getItem('autolink_providers');
    return saved ? JSON.parse(saved) : INITIAL_PROVIDERS;
  });

  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('autolink_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('autolink_appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('autolink_categories');
    return saved ? JSON.parse(saved) : SERVICE_CATEGORIES;
  });

  // Search Filter State for Core Discovery
  const [searchFilter, setSearchFilter] = useState({
    location: '',
    serviceId: ''
  });

  // LocalStorage Persistors
  useEffect(() => {
    localStorage.setItem('autolink_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('autolink_providers', JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem('autolink_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('autolink_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('autolink_categories', JSON.stringify(categories));
  }, [categories]);

  // Demo Role Switching Handler
  const switchDemoRole = (roleKey) => {
    if (DEMO_USERS[roleKey]) {
      setCurrentUser(DEMO_USERS[roleKey]);
    }
  };

  // Customer Vehicle Actions
  const addVehicle = (vehicleData) => {
    const newVehicle = {
      id: `veh-${Date.now()}`,
      customerId: currentUser.id,
      ...vehicleData
    };
    setVehicles((prev) => [newVehicle, ...prev]);
    return newVehicle;
  };

  const removeVehicle = (vehicleId) => {
    setVehicles((prev) => prev.filter((v) => v.id !== vehicleId));
  };

  // Appointment Actions
  const createAppointmentRequest = ({ providerId, serviceId, vehicleId, requestedDate, requestedTime, notes }) => {
    const provider = providers.find((p) => p.id === providerId);
    const service = categories.find((c) => c.id === serviceId);
    const vehicle = vehicles.find((v) => v.id === vehicleId);

    const newAppointment = {
      id: `apt-${Date.now()}`,
      appointmentNo: `APT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      vehicleId: vehicle ? vehicle.id : '',
      vehicleDetails: vehicle ? `${vehicle.make} ${vehicle.model} (${vehicle.regNumber})` : 'Vehicle',
      providerId: provider ? provider.id : '',
      providerName: provider ? provider.businessName : 'Service Center',
      providerTown: provider ? provider.town : '',
      serviceId: service ? service.id : '',
      serviceName: service ? service.name : 'Vehicle Service',
      requestedDate,
      requestedTime,
      notes: notes || '',
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    return newAppointment;
  };

  const updateAppointmentStatus = (appointmentId, newStatus, reason = '', reschedDate = '', reschedTime = '') => {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id === appointmentId) {
          return {
            ...apt,
            status: newStatus,
            statusReason: reason || apt.statusReason,
            rescheduledDate: reschedDate || apt.rescheduledDate,
            rescheduledTime: reschedTime || apt.rescheduledTime
          };
        }
        return apt;
      })
    );
  };

  // Service Provider Actions
  const updateProviderProfile = (providerId, updatedFields) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === providerId ? { ...p, ...updatedFields } : p))
    );
  };

  const toggleProviderService = (providerId, serviceCatId) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id === providerId) {
          const exists = p.offeredServiceIds.includes(serviceCatId);
          const updatedServices = exists
            ? p.offeredServiceIds.filter((id) => id !== serviceCatId)
            : [...p.offeredServiceIds, serviceCatId];
          return { ...p, offeredServiceIds: updatedServices };
        }
        return p;
      })
    );
  };

  // Admin Verification Action
  const toggleProviderVerification = (providerId) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === providerId ? { ...p, isVerified: !p.isVerified } : p))
    );
  };

  // Category Management Actions
  const addCategory = (categoryData) => {
    const newCat = {
      id: `cat-${Date.now()}`,
      ...categoryData
    };
    setCategories((prev) => [...prev, newCat]);
  };

  const deleteCategory = (catId) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        switchDemoRole,
        towns: SRI_LANKA_TOWNS,
        providers,
        vehicles,
        appointments,
        categories,
        searchFilter,
        setSearchFilter,
        addVehicle,
        removeVehicle,
        createAppointmentRequest,
        updateAppointmentStatus,
        updateProviderProfile,
        toggleProviderService,
        toggleProviderVerification,
        addCategory,
        deleteCategory
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
