abstract class AbstractService {


  setLocalStorage(objects: Object[], itemName: string): void {
    localStorage.setItem(itemName, JSON.stringify(objects))
  }

  getLocalStorage(itemName: string) : Object[] | null {
    const item = localStorage.getItem(itemName)
    if (!item || item === 'undefined' || item === 'null') {
      return null
    }
    try {
      return JSON.parse(item)
    } catch (error) {
      console.error('Error parsing localStorage item:', itemName, error)
      return null
    }
  }

  getItemName(itemName: string, term: string = "", group: string = "", property: string = ""): string {
    if (term + group + property == "") {
      return itemName
    }
    return itemName + "_" + term + group + property
  }
}

export default AbstractService;