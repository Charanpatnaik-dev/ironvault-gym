import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { CLASSES, PLANS, type GymClass, type PlanId } from '../data/site'
import { makeReference, readStorage, writeStorage } from '../lib/storage'

export interface MembershipBooking {
  id: string
  planId: PlanId
  planName: string
  months: number
  monthlyPrice: number
  discount: number
  total: number
  fullName: string
  email: string
  phone: string
  startDate: string
  goal: string
  createdAt: string
}

export interface ClassBooking {
  id: string
  classId: string
  className: string
  trainer: string
  date: string
  time: string
  fullName: string
  email: string
  createdAt: string
}

export interface Toast {
  id: string
  message: string
  type: 'success' | 'info' | 'error'
}

interface VaultContextValue {
  membershipBookings: MembershipBooking[]
  classBookings: ClassBooking[]
  toasts: Toast[]
  membershipModalOpen: boolean
  selectedPlan: PlanId
  openMembershipModal: (plan?: PlanId) => void
  closeMembershipModal: () => void
  activeClass: GymClass | null
  openClassModal: (gymClass: GymClass) => void
  closeClassModal: () => void
  bookMembership: (
    data: Omit<MembershipBooking, 'id' | 'createdAt' | 'planName' | 'monthlyPrice'>,
  ) => MembershipBooking
  reserveClass: (
    gymClass: GymClass,
    attendee: { fullName: string; email: string },
  ) => { ok: boolean; reason?: string; booking?: ClassBooking }
  removeMembership: (id: string) => void
  removeClassBooking: (id: string) => void
  getAvailableSeats: (gymClass: GymClass) => number
  isClassReservedBy: (classId: string, email: string) => boolean
  pushToast: (message: string, type?: Toast['type']) => void
  dismissToast: (id: string) => void
}

const VaultContext = createContext<VaultContextValue | null>(null)

const MEMBERSHIP_KEY = 'ironvault.membership.bookings.v1'
const CLASS_KEY = 'ironvault.class.bookings.v1'

export function VaultProvider({ children }: { children: ReactNode }) {
  const [membershipBookings, setMembershipBookings] = useState<MembershipBooking[]>(() =>
    readStorage<MembershipBooking[]>(MEMBERSHIP_KEY, []),
  )
  const [classBookings, setClassBookings] = useState<ClassBooking[]>(() =>
    readStorage<ClassBooking[]>(CLASS_KEY, []),
  )
  const [toasts, setToasts] = useState<Toast[]>([])
  const [membershipModalOpen, setMembershipModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('pro')
  const [activeClass, setActiveClass] = useState<GymClass | null>(null)

  useEffect(() => writeStorage(MEMBERSHIP_KEY, membershipBookings), [membershipBookings])
  useEffect(() => writeStorage(CLASS_KEY, classBookings), [classBookings])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (message: string, type: Toast['type'] = 'success') => {
      const id = makeReference('T')
      setToasts((prev) => [...prev.slice(-3), { id, message, type }])
      window.setTimeout(() => dismissToast(id), 4500)
    },
    [dismissToast],
  )

  const openMembershipModal = useCallback((plan?: PlanId) => {
    if (plan) setSelectedPlan(plan)
    setMembershipModalOpen(true)
  }, [])

  const closeMembershipModal = useCallback(() => setMembershipModalOpen(false), [])

  const openClassModal = useCallback((gymClass: GymClass) => setActiveClass(gymClass), [])
  const closeClassModal = useCallback(() => setActiveClass(null), [])

  const bookMembership = useCallback<VaultContextValue['bookMembership']>(
    (data) => {
      const plan = PLANS.find((p) => p.id === data.planId) ?? PLANS[0]
      const booking: MembershipBooking = {
        ...data,
        id: makeReference('IV'),
        planName: plan.name,
        monthlyPrice: plan.monthlyPrice,
        createdAt: new Date().toISOString(),
      }
      setMembershipBookings((prev) => [booking, ...prev])
      pushToast(`${plan.name} booking confirmed — ${booking.id}`, 'success')
      return booking
    },
    [pushToast],
  )

  const removeMembership = useCallback((id: string) => {
    setMembershipBookings((prev) => prev.filter((b) => b.id !== id))
  }, [])

  const removeClassBooking = useCallback((id: string) => {
    setClassBookings((prev) => prev.filter((b) => b.id !== id))
  }, [])

  const isClassReservedBy = useCallback(
    (classId: string, email: string) =>
      classBookings.some(
        (b) => b.classId === classId && b.email.toLowerCase() === email.toLowerCase(),
      ),
    [classBookings],
  )

  const getAvailableSeats = useCallback(
    (gymClass: GymClass) => {
      const reserved = classBookings.filter((b) => b.classId === gymClass.id).length
      return Math.max(0, gymClass.seats - reserved)
    },
    [classBookings],
  )

  const reserveClass = useCallback<VaultContextValue['reserveClass']>(
    (gymClass, attendee) => {
      const email = attendee.email.trim().toLowerCase()
      if (classBookings.some((b) => b.classId === gymClass.id && b.email.toLowerCase() === email)) {
        return { ok: false, reason: 'You already have a seat reserved in this session.' }
      }
      if (getAvailableSeats(gymClass) <= 0) {
        return { ok: false, reason: 'This session is currently full. Try another slot.' }
      }
      const booking: ClassBooking = {
        id: makeReference('CLS'),
        classId: gymClass.id,
        className: gymClass.name,
        trainer: gymClass.trainer,
        date: gymClass.date,
        time: gymClass.time,
        fullName: attendee.fullName.trim(),
        email,
        createdAt: new Date().toISOString(),
      }
      setClassBookings((prev) => [booking, ...prev])
      pushToast(`Seat reserved for ${gymClass.name} — ${booking.id}`, 'success')
      return { ok: true, booking }
    },
    [classBookings, getAvailableSeats, pushToast],
  )

  const value = useMemo<VaultContextValue>(
    () => ({
      membershipBookings,
      classBookings,
      toasts,
      membershipModalOpen,
      selectedPlan,
      openMembershipModal,
      closeMembershipModal,
      activeClass,
      openClassModal,
      closeClassModal,
      bookMembership,
      reserveClass,
      removeMembership,
      removeClassBooking,
      getAvailableSeats,
      isClassReservedBy,
      pushToast,
      dismissToast,
    }),
    [
      membershipBookings,
      classBookings,
      toasts,
      membershipModalOpen,
      selectedPlan,
      openMembershipModal,
      closeMembershipModal,
      activeClass,
      openClassModal,
      closeClassModal,
      bookMembership,
      reserveClass,
      removeMembership,
      removeClassBooking,
      getAvailableSeats,
      isClassReservedBy,
      pushToast,
      dismissToast,
    ],
  )

  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>
}

export function useVault() {
  const ctx = useContext(VaultContext)
  if (!ctx) throw new Error('useVault must be used inside VaultProvider')
  return ctx
}

export function getBaseClass(id: string): GymClass | undefined {
  return CLASSES.find((c) => c.id === id)
}
