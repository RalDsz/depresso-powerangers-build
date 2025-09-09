import React from 'react';
import { Alert } from 'react-native';
import TherapistList from '../root/screens/TherapistList';

export default function TherapistsRoute() {
  return (
    <TherapistList onSelect={(id: string) => Alert.alert('Selected therapist', id)} />
  );
}




