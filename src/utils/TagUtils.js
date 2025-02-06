import { equals, equalsIgnoreCase } from "./StrUtils";

export const LABEL = 'label'
export const INPUT = 'input'
export const TEXT = 'text'
export const PASSWORD = 'password'
export const NUMBER = 'number'
export const EMAIL = 'email'
export const DATE = 'date'
export const TIME = 'time'
export const DATETIME_LOCAL = 'datetime-local'
export const MONTH = 'month'
export const WEEK = 'week'
export const COLOR = 'color'
export const FILE = 'file'
export const CHECKBOX = 'checkbox'
export const RADIO = 'radio'
export const TEXTAREA = 'textarea'

export function isLabel(element) {
    return equalsIgnoreCase(element.tagName, LABEL)
}

export function isTextarea(element) {
    return equalsIgnoreCase(element.tagName, TEXTAREA)
}

export function isInput(element) {
    return equalsIgnoreCase(element.tagName, INPUT)
}

export function isRadio(element) {
    return isInput(element) && equals(element.type, RADIO)
}