import { useEffect, useRef, useState } from 'react'
import {
  Camera,
  CheckCircle2,
  KeyRound,
  Pencil,
  Trash2,
  UserRound,
} from 'lucide-react'
import { Badge, Button, Card, Input } from '../ui'
import { SettingsNotice } from './SettingsNotice'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[0-9][0-9\s().-]{6,19}$/
const imageTypes = new Set(['image/jpeg', 'image/png', 'image/webp'])

function blankProfile(profile) {
  return {
    fullName: profile.fullName || '',
    email: profile.email || '',
    mobileNumber: profile.mobileNumber || '',
    dateOfBirth: profile.dateOfBirth || '',
    address: profile.address || '',
  }
}

function localDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function displayValue(value) {
  return value?.trim() || 'Not provided'
}

export function AccountSettingsSection({ accountInfo, onNavigateToSecurity, onSaveProfile, profile }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(() => blankProfile(profile))
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState(null)
  const [savedPhoto, setSavedPhoto] = useState('')
  const [draftPhoto, setDraftPhoto] = useState('')
  const [today] = useState(() => localDateString(new Date()))
  const fileInputRef = useRef(null)
  const objectUrls = useRef(new Set())

  useEffect(() => () => {
    objectUrls.current.forEach((url) => URL.revokeObjectURL(url))
    objectUrls.current.clear()
  }, [])

  const disposePhoto = (url) => {
    if (!url || !objectUrls.current.has(url)) return
    URL.revokeObjectURL(url)
    objectUrls.current.delete(url)
  }

  const startEditing = () => {
    setDraft(blankProfile(profile))
    setDraftPhoto(savedPhoto)
    setErrors({})
    setNotice(null)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    if (draftPhoto !== savedPhoto) disposePhoto(draftPhoto)
    setDraft(blankProfile(profile))
    setDraftPhoto(savedPhoto)
    setErrors({})
    setNotice(null)
    setIsEditing(false)
  }

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setNotice(null)
  }

  const selectPhoto = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!imageTypes.has(file.type)) {
      setErrors((current) => ({ ...current, photo: 'Choose a JPG, PNG, or WebP image.' }))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((current) => ({ ...current, photo: 'Choose an image smaller than 5 MB.' }))
      return
    }

    const previewUrl = URL.createObjectURL(file)
    objectUrls.current.add(previewUrl)
    if (draftPhoto !== savedPhoto) disposePhoto(draftPhoto)
    setDraftPhoto(previewUrl)
    setErrors((current) => ({ ...current, photo: undefined }))
    setNotice(null)
  }

  const removePhoto = () => {
    if (draftPhoto !== savedPhoto) disposePhoto(draftPhoto)
    setDraftPhoto('')
    setErrors((current) => ({ ...current, photo: undefined }))
    setNotice(null)
  }

  const validate = () => {
    const nextErrors = {}
    if (!draft.fullName.trim()) nextErrors.fullName = 'Enter your full name.'
    if (!draft.email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!emailPattern.test(draft.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (draft.mobileNumber.trim() && !phonePattern.test(draft.mobileNumber.trim())) {
      nextErrors.mobileNumber = 'Enter a valid mobile number.'
    }
    if (draft.dateOfBirth && draft.dateOfBirth > today) {
      nextErrors.dateOfBirth = 'Date of birth cannot be in the future.'
    }
    return nextErrors
  }

  const saveChanges = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    setNotice(null)
    if (Object.keys(nextErrors).length) return

    const updatedProfile = {
      ...draft,
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      mobileNumber: draft.mobileNumber.trim(),
      address: draft.address.trim(),
    }

    try {
      await onSaveProfile(updatedProfile)
      if (savedPhoto && savedPhoto !== draftPhoto) disposePhoto(savedPhoto)
      setSavedPhoto(draftPhoto)
      setDraft(updatedProfile)
      setIsEditing(false)
      setNotice({
        type: 'success',
        text: 'Profile details were saved in this browser only. The profile picture preview is not uploaded or saved to a server.',
      })
    } catch (error) {
      setNotice({
        type: 'error',
        text: error instanceof Error && error.name === 'QuotaExceededError'
          ? 'Browser storage is full. Clear some space before saving your profile.'
          : 'Profile details could not be saved in this browser.',
      })
    }
  }

  const initials = profile.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <Card id="account" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <UserRound size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">Account settings</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Manage your profile details and account information.</p>
          </div>
        </div>
        {!isEditing && (
          <Button type="button" variant="secondary" size="sm" onClick={startEditing}>
            <Pencil size={13} aria-hidden="true" />
            Edit Profile
          </Button>
        )}
      </div>

      <div className="grid items-start gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(230px,.7fr)]">
        <div>
          {isEditing ? (
            <form onSubmit={saveChanges} noValidate>
              <div className="mb-5 flex flex-wrap items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#EAF0F6] text-brand-primary">
                  {draftPhoto
                    ? <img src={draftPhoto} alt="Profile picture preview" className="h-full w-full object-cover" />
                    : <span className="text-sm font-bold">{initials || <UserRound size={22} />}</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    aria-label="Choose profile picture"
                    className="sr-only"
                    onChange={selectPhoto}
                  />
                  <Button type="button" variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Camera size={13} aria-hidden="true" />
                    Upload picture
                  </Button>
                  {draftPhoto && (
                    <Button type="button" variant="ghost" size="sm" onClick={removePhoto}>
                      <Trash2 size={13} aria-hidden="true" />
                      Remove
                    </Button>
                  )}
                </div>
                <p className="basis-full text-[10px] text-brand-secondary sm:ml-20">JPG, PNG, or WebP up to 5 MB. Preview only; no file is uploaded.</p>
                {errors.photo && <p role="alert" className="basis-full text-[11px] text-red-600 sm:ml-20">{errors.photo}</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="account-full-name"
                  label="Full name"
                  autoComplete="name"
                  required
                  value={draft.fullName}
                  error={errors.fullName}
                  onChange={(event) => updateDraft('fullName', event.target.value)}
                />
                <Input
                  id="account-email"
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  required
                  value={draft.email}
                  error={errors.email}
                  onChange={(event) => updateDraft('email', event.target.value)}
                />
                <Input
                  id="account-mobile"
                  label="Mobile number"
                  type="tel"
                  autoComplete="tel"
                  hint="Optional"
                  value={draft.mobileNumber}
                  error={errors.mobileNumber}
                  onChange={(event) => updateDraft('mobileNumber', event.target.value)}
                />
                <Input
                  id="account-date-of-birth"
                  label="Date of birth"
                  type="date"
                  autoComplete="bday"
                  max={today}
                  hint="Optional"
                  value={draft.dateOfBirth}
                  error={errors.dateOfBirth}
                  onChange={(event) => updateDraft('dateOfBirth', event.target.value)}
                />
                <label htmlFor="account-address" className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[12px] font-bold text-brand-text">Address <span className="font-normal text-brand-secondary">(optional)</span></span>
                  <textarea
                    id="account-address"
                    autoComplete="street-address"
                    rows={3}
                    value={draft.address}
                    onChange={(event) => updateDraft('address', event.target.value)}
                    className="w-full resize-y rounded-brand-sm border border-brand-border bg-white px-3 py-2.5 text-[13px] text-brand-text outline-none focus:border-brand-primary"
                  />
                </label>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2">
                <Button type="button" variant="secondary" onClick={cancelEditing}>Cancel</Button>
                <Button type="submit"><CheckCircle2 size={14} aria-hidden="true" /> Save Changes</Button>
              </div>
            </form>
          ) : (
            <>
              <div className="mb-5 flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#EAF0F6] text-brand-primary">
                  {savedPhoto
                    ? <img src={savedPhoto} alt={`${profile.fullName || 'Account'} profile`} className="h-full w-full object-cover" />
                    : <span className="text-sm font-bold">{initials || <UserRound size={22} />}</span>}
                </div>
                <div>
                  <div className="text-[13px] font-bold text-brand-text">{displayValue(profile.fullName)}</div>
                  <div className="mt-1 text-[11px] text-brand-secondary">{displayValue(profile.email)}</div>
                </div>
              </div>
              <dl className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-semibold text-brand-secondary">Mobile number</dt>
                  <dd className="mt-1 break-words text-[12px] text-brand-text">{displayValue(profile.mobileNumber)}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold text-brand-secondary">Date of birth</dt>
                  <dd className="mt-1 text-[12px] text-brand-text">{displayValue(profile.dateOfBirth)}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[10px] font-semibold text-brand-secondary">Address</dt>
                  <dd className="mt-1 whitespace-pre-line text-[12px] text-brand-text">{displayValue(profile.address)}</dd>
                </div>
              </dl>
            </>
          )}
        </div>

        <Card as="aside" aria-label="Account information" className="bg-[#FAFBFC] p-4">
          <h3 className="text-[11px] font-bold text-brand-text">Account information</h3>
          <dl className="mt-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[10px] text-brand-secondary">User ID</dt>
              <dd className="text-right text-[10px] font-semibold text-brand-text">{accountInfo.userId}</dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[10px] text-brand-secondary">Account created</dt>
              <dd className="text-right text-[10px] font-semibold text-brand-text">
                {accountInfo.createdAt || 'Unavailable in demo'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[10px] text-brand-secondary">Status</dt>
              <dd><Badge variant="neutral">{accountInfo.status}</Badge></dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-brand-border pt-3 text-[9px] leading-4 text-brand-secondary">
            Demo metadata only. No real account identifier or creation date is available.
          </p>
          <div className="mt-4 border-t border-brand-border pt-3">
            <Button type="button" variant="secondary" size="sm" onClick={onNavigateToSecurity}>
              <KeyRound size={13} aria-hidden="true" />
              Change password
            </Button>
            <p className="mt-2 text-[9px] leading-4 text-brand-secondary">Opens Security settings. Password changes are not connected in this demo.</p>
          </div>
        </Card>
      </div>

      {notice && (
        <SettingsNotice type={notice.type} className="mx-4 mb-4 sm:mx-5">{notice.text}</SettingsNotice>
      )}
    </Card>
  )
}
